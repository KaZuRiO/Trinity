using backend.Attributes;
using backend.Configuration;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RolesController(AppDbContext context) : ControllerBase
    {
        private readonly AppDbContext _context = context;

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var roles = _context.Roles
                .Include(r => r.Users)
                .ToList();
            return Ok(roles);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var role = _context.Roles
                .Include(r => r.Users)
                .FirstOrDefault(r => r.Id == id);
            if (role == null)
            {
                return NotFound();
            }
            return Ok(role);
        }
        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Post([FromBody] RoleDto roleDto)
        {
            if (roleDto.AccessLevel > RequiredAccessAttribute.GetAccessLevel(User))
            {
                return Unauthorized("Can't create role with access level greater than user");
            }

            var role = new Role
            {
                Libelle = roleDto.Libelle,
                AccessLevel = roleDto.AccessLevel
            };
            _context.Roles.Add(role);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = role.Id }, role);
        }
        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Put(int id, [FromBody] RoleDto role)
        {
            var roleToModify = _context.Roles.Find(id);
            if (roleToModify == null)
            {
                return BadRequest();
            }

            var access = RequiredAccessAttribute.GetAccessLevel(User);
            if (role.AccessLevel > access || roleToModify.AccessLevel > access)
            {
                return Unauthorized("Can't modify role with access level greater than user");
            }

            roleToModify.Libelle = role.Libelle;
            _context.Roles.Update(roleToModify);
            _context.SaveChanges();
            return Ok(roleToModify);
        }
        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(3)]
        public IActionResult Delete(int id)
        {
            var role = _context.Roles.Find(id);
            if (role == null)
            {
                return NotFound();
            }

            if (role.AccessLevel > RequiredAccessAttribute.GetAccessLevel(User))
            {
                return Unauthorized("Can't delete role with access level greater than user");
            }

            _context.Roles.Remove(role);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
