using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class RolesController(IRoleService roleService) : ControllerBase
    {
        private readonly IRoleService _roleService = roleService;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var roles = await _roleService.GetAllAsync();
            return Ok(roles);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] RoleService roleService)
        {
            var role = await roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }
            return Ok(role);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] RoleDto roleDto, [FromServices] RoleService roleService)
        {
            var role = new Role
            {
                Libelle = roleDto.Libelle,
                AccessLevel = roleDto.AccessLevel
            };
            await roleService.AddAsync(role);
            return CreatedAtAction(nameof(Get), new { id = role.Id }, role);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(int id, [FromBody] RoleDto roleDto, [FromServices] RoleService roleService)
        {
            var role = await roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }

            role.Libelle = roleDto.Libelle;
            role.AccessLevel = roleDto.AccessLevel;

            await roleService.UpdateAsync(role);
            return NoContent();
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] RoleService roleService)
        {
            var role = await roleService.GetById(id);
            if (role == null)
            {
                return NotFound();
            }

            await roleService.DeleteAsync(id);
            return NoContent();
        }
    }
}