using backend.Applications.Base;
using backend.Domain.Dto;
using backend.Domain.Models;
using backend.Infrastructure.Repository;
using BCrypt.Net;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Net;
using System.Net.WebSockets;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using System;



namespace backend.Applications.Service
{
    public interface IAuthService : IBaseService<User>
    {
        Task<string?> Login(string email, string password);
        Task<string?> Register(RegisterDto registerDto);
    }
    public class AuthService : BaseService<UserRepository, User>
    {
        private readonly UserRepository _userRepository;
        private readonly UserService _userService;
        private readonly RoleService _roleService;

        public AuthService(UserRepository repository, UserService userService, RoleService roleService) : base(repository)
        {
            _userRepository = repository;
            _userService = userService ?? throw new ArgumentNullException(nameof(userService));
            _roleService = roleService ?? throw new ArgumentNullException(nameof(roleService));
        }

        public async Task<string?> Login(string email, string password)
        {
            var user = await _userRepository.GetUserByMail(email);
            if (user == null || !BCrypt.Net.BCrypt.Verify(password, user.Password))
            {
                return null;
            }
            var token = GenerateJwtToken(user);

            return token;
        }

        public async Task<string?> Register(RegisterDto registerDto)
        {
            var hashed = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);
            var role = await _roleService.GetById(registerDto.RoleId);

            if (role == null)
            {
                return null;
            }

            if (role.AccessLevel > 1)
            {
                return null;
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

            await _userService.AddAsync(user);
            return GenerateJwtToken(user);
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
    }
}