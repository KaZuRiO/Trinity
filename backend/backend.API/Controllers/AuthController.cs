using backend.Domain.Models;
using backend.Domain.Dto;
using backend.Applications.Service;
using Microsoft.AspNetCore.Cryptography.KeyDerivation;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.Net.WebSockets;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using BCrypt;
using System.IdentityModel.Tokens.Jwt;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class AuthController(IAuthService authService) : ControllerBase
    {
        private readonly IAuthService _authService = authService;

        // var token = _authService.Register(userDto.email. userDto.password);

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto userDto)
        {
            var token = await _authService.Register(userDto);
            if (token == null)
            {
                return BadRequest();
            }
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
        
        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto userDto)
        {
            var token = await _authService.Login(userDto.Email, userDto.Password);
            if (token == null)
            {
                return Unauthorized();
            }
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