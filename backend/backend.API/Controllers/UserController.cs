using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using BCrypt.Net;
using Microsoft.AspNetCore.Mvc;

namespace backend.API.Controllers
{
    [Route("[controller]")]
    [ApiController]
    public class UsersController(IUserService userService, IRoleService roleService) : ControllerBase
    {
        private readonly IUserService _userService = userService;

        private readonly IRoleService _roleService = roleService;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var users = await _userService.GetAllAsync();
            return Ok(users);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] UserService userService)
        {
            var user = await userService.GetById(id);
            if (user == null)
            {
                return NotFound();
            }
            return Ok(user);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] RegisterDto userDto, [FromServices] UserService userService)
        {
            var role = await _roleService.GetById(userDto.RoleId);
            if (role == null)
            {
                return NotFound();
            }

            var user = new User
            {
                FirstName = userDto.FirstName,
                LastName = userDto.LastName,
                Email = userDto.Email,
                Password = BCrypt.Net.BCrypt.HashPassword(userDto.Password),
                PhoneNumber = userDto.PhoneNumber,
                Role = role,
                IsActive = true,
                Adress = userDto.Adress,
                Zipcode = userDto.Zipcode,
                Country = userDto.Country,
                City = userDto.City
            };

            await userService.AddAsync(user);
            return CreatedAtAction(nameof(Get), new { id = user.Id }, user);
        }

        // [HttpPut("{id}")]
        // [Authorize]
        // public async Task<IActionResult> Put(int id, [FromBody] UserDto userDto, [FromServices] UserService userService)
        // {
        //     var userToModify = await userService.GetById(id);
        //     if (userToModify == null)
        //     {
        //         return NotFound();
        //     }

        //     userToModify.FirstName = userDto.FirstName;
        //     userToModify.LastName = userDto.LastName;
        //     userToModify.Email = userDto.Email;
        //     userToModify.PhoneNumber = userDto.PhoneNumber;
        //     userToModify.IsActive = userDto.IsActive;
        //     userToModify.Adress = userDto.Adress;
        //     userToModify.Zipcode = userDto.Zipcode;
        //     userToModify.Country = userDto.Country;
        //     userToModify.City = userDto.City;

        //     await userService.UpdateAsync(userToModify);
        //     return Ok(userToModify);
        // }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] UserService userService)
        {
            await userService.DeleteAsync(id);
            return Ok();
        }
    }
}