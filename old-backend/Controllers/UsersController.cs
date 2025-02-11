using backend.Attributes;
using backend.Configuration;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class UsersController(AppDbContext context) : ControllerBase
    {
        private readonly AppDbContext _context = context;

        [HttpGet]
        [Authorize]
        public IActionResult Get()
        {
            var users = _context.Users
                .Include(u => u.Role)
                .Include(u => u.Orders)
                .Where(u => u.Role.AccessLevel < RequiredAccessAttribute.GetAccessLevel(User))
                .ToList();
            return Ok(users);
        }

        [HttpGet("{id}")]
        [Authorize]
        public IActionResult Get(int id)
        {
            var user = _context.Users
                .Include(u => u.Role)
                .Include(u => u.Orders)
                .FirstOrDefault(u => u.Id == id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(5)]
        public IActionResult Post([FromBody] RegisterDto dto)
        {
            var role = _context.Roles.Find(dto.RoleId);
            if (role == null)
            {
                return NotFound();
            }

            if (role.AccessLevel > RequiredAccessAttribute.GetAccessLevel(User))
            {
                return Forbid("Can't create user with role with access level greater than user");
            }

            var user = new User
            {
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                Password = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                PhoneNumber = dto.PhoneNumber,
                Role = role,
                IsActive = true,
                Adress = dto.Adress,
                Zipcode = dto.Zipcode,
                Country = dto.Country,
                City = dto.City
            };
            _context.Users.Add(user);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = user.Id }, user);
        }

        [HttpPut("{id}")]
        [Authorize]
        public IActionResult Put(int id, [FromBody] UserDto user)
        {
            if (user == null)
            {
                return BadRequest("Données utilisateur invalides.");
            }

            var userToModify = _context.Users
                .Include(u => u.Role)
                .FirstOrDefault(u => u.Id == id);

            if (userToModify == null)
            {
                return NotFound("Utilisateur non trouvé.");
            }

            var access = RequiredAccessAttribute.GetAccessLevel(User);
            if (userToModify.Role.AccessLevel > access)
            {
                return Forbid("Can't modify user with role with access level greater than user");
            }

            if (userToModify.Role.Id != user.RoleId)
            {
                if (user.RoleId != null && userToModify.Role.Id != user.RoleId)
                {
                    var role = _context.Roles.Find(user.RoleId);
                    if (role == null)
                    {
                        return NotFound("Rôle non trouvé.");
                    }

                    if (role.AccessLevel > access)
                    {
                        return Forbid("Can't change user role with role with access level greater than user");
                    }

                    userToModify.Role = role;
                }              
            }
            userToModify.Email = user.Email ?? userToModify.Email;
            userToModify.FirstName = user.FirstName ?? userToModify.FirstName;
            userToModify.LastName = user.LastName ?? userToModify.LastName;
            userToModify.PhoneNumber = user.PhoneNumber ?? userToModify.PhoneNumber;
            userToModify.IsActive = user.IsActive;
            userToModify.Adress = user.Adress ?? userToModify.Adress;
            userToModify.Zipcode = user.Zipcode ?? userToModify.Zipcode;
            userToModify.City = user.City ?? userToModify.City;
            userToModify.Country = user.Country ?? userToModify.Country;

            _context.Users.Update(userToModify);
            _context.SaveChanges();
            return Ok(userToModify);

        }

        [HttpDelete("{id}")]
        [Authorize]
        public IActionResult Delete(int id)
        {
            var user = _context.Users.Find(id);
            if (user == null)
            {
                return NotFound();
            }

            if (user.Role.AccessLevel > RequiredAccessAttribute.GetAccessLevel(User))
            {
                return Forbid("Can't delete user with role with access level greater than user");
            }

            _context.Users.Remove(user);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
