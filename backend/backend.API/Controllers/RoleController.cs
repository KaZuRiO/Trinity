using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using backend.API.Attributes;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RolesController(IRoleService roleService) : ControllerBase
    {
        private readonly IRoleService _roleService = roleService;

        [HttpGet]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Get()
        {
            var roles = await _roleService.GetAllAsync();
            return Ok(roles);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public async Task<IActionResult> Get(int id)
        {
            var role = await _roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }
            return Ok(role);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Post([FromBody] RoleDto roleDto)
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
            await _roleService.AddAsync(role);
            return CreatedAtAction(nameof(Get), new { id = role.Id }, role);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Put(int id, [FromBody] RoleDto roleDto)
        {
            var role = await _roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }

            var access = RequiredAccessAttribute.GetAccessLevel(User);
            if (role.AccessLevel > access || role.AccessLevel > access)
            {
                return Unauthorized("Can't modify role with access level greater than user");
            }

            role.Libelle = roleDto.Libelle;
            role.AccessLevel = roleDto.AccessLevel;

            await _roleService.UpdateAsync(role);
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Delete(int id)
        {
            var role = await _roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }

            if (role.AccessLevel > RequiredAccessAttribute.GetAccessLevel(User))
            {
                return Unauthorized("Can't delete role with access level greater than user");
            }

            await _roleService.DeleteAsync(id);
            return NoContent();
        }
    }
}