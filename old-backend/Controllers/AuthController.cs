using backend.Configuration;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Cryptography.KeyDerivation;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Net.WebSockets;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using BCrypt;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController(AppDbContext context) : ControllerBase
    {
        private readonly AppDbContext _context = context;

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginDto userDto)
        {
            var user = _context.Users
                .Include(u => u.Role)
                .FirstOrDefault(u => u.Email == userDto.Email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(userDto.Password, user.Password))
            {
                return Unauthorized();
            }
            var token = GenerateJwtToken(user);
            Response.Cookies.Append("token", token, new CookieOptions
            {
                Secure = false,
                HttpOnly = true,
                SameSite = SameSiteMode.Lax,
                Domain = "localhost",
                Expires = DateTime.Now.AddMinutes(30)
            });
            return Ok();
        }

        [HttpPost("register")]
        public IActionResult Register([FromBody] RegisterDto registerDto)
        {
            var hashed = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);

            var role = _context.Roles.Find(registerDto.RoleId);
            if (role == null)
            {
                return NotFound();
            }

            if (role.AccessLevel > 1)
            {
                return Unauthorized("Register failed: Access level too high");
            }

            var user = new User
            {
                FirstName = registerDto.FirstName,
                LastName = registerDto.LastName,
                Email = registerDto.Email,
                PhoneNumber = registerDto.PhoneNumber,
                Password = hashed,
                Role = role,
                Adress = registerDto.Adress,
                Zipcode = registerDto.Zipcode,
                Country = registerDto.Country,
                City = registerDto.City
            };
            _context.Users.Add(user);
            _context.SaveChanges();
            var token = GenerateJwtToken(user);
            Response.Cookies.Append("token", token, new CookieOptions
            {
                Secure = false,
                HttpOnly = true,
                SameSite = SameSiteMode.Lax,
                Domain = "localhost",
                Expires = DateTime.Now.AddMinutes(30)
            });
            return Ok();

        }

        private string GenerateJwtToken(User user)
        {
            var claims = new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
                new Claim(JwtRegisteredClaimNames.GivenName, user.FirstName + " " + user.LastName),
                new Claim("access_level", user.Role.AccessLevel.ToString()),
                new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString()),
            };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_KEY") ?? ""));
            var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

            var token = new JwtSecurityToken(
                issuer: "http://localhost:8080",
                audience: "http://localhost:8080",
                claims: claims,
                expires: DateTime.Now.AddMinutes(30),
                signingCredentials: creds
            );

            return new JwtSecurityTokenHandler().WriteToken(token);
        }

        public static bool VerifyAccess(ClaimsPrincipal user, int required_level)
        {
            var user_level = int.Parse(user.FindFirst("access_level")?.Value ?? "0");
            return user_level >= required_level;
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete("token");
            return Ok();
        }

        [HttpGet("check-token")]
        public IActionResult CheckToken()
        {
            var token = Request.Cookies["token"];

            if (string.IsNullOrEmpty(token))
            {
                return Unauthorized(new { message = "Aucun token trouvé." });
            }

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.UTF8.GetBytes(Environment.GetEnvironmentVariable("JWT_KEY") ?? "");

            try
            {
                var claimsPrincipal = tokenHandler.ValidateToken(token, new TokenValidationParameters
                {
                    ValidateIssuerSigningKey = true,
                    IssuerSigningKey = new SymmetricSecurityKey(key),
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidIssuer = "http://localhost:8080",
                    ValidAudience = "http://localhost:8080",
                    ValidateLifetime = true
                }, out SecurityToken validatedToken);

                return Ok(new { message = "Token valide.", user = claimsPrincipal.Identity?.Name });
            }
            catch (SecurityTokenException)
            {
                return Unauthorized(new { message = "Token invalide ou expiré." });
            }
        }
    }
}
