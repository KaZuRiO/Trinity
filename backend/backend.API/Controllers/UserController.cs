using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using BCrypt.Net;
using Microsoft.AspNetCore.Mvc;
using backend.API.Attributes;
using backend.API.Utilities;

namespace backend.API.Controllers
{
  [Route("[controller]")]
  [ApiController]
  public class UsersController(IUserService userService, IRoleService roleService) : ControllerBase
  {
    private readonly IUserService _userService = userService;

    private readonly IRoleService _roleService = roleService;

    /// ==========================
    /// ========== USER ==========
    /// ==========================

    [HttpGet("me")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> GetUserInformation()
    {
      var id = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound();
      }
      return Ok(user);
    }

    [HttpPut("me")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> UpdateUserInformation([FromBody] UserDto userDto)
    {
      var id = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound("User doesn't exist!");
      }

      var role = await _roleService.GetById(userDto.RoleId);
      if (role == null)
      {
        return NotFound("Role doesn't exist!");
      }

      user.Email = userDto.Email ?? user.Email;
      user.FirstName = userDto.FirstName ?? user.FirstName;
      user.LastName = userDto.LastName ?? user.LastName;
      user.PhoneNumber = userDto.PhoneNumber ?? user.PhoneNumber;
      user.IsActive = userDto.IsActive;
      user.Adress = userDto.Adress ?? user.Adress;
      user.Zipcode = userDto.Zipcode ?? user.Zipcode;
      user.City = userDto.City ?? user.City;
      user.Country = userDto.Country ?? user.Country;

      await _userService.UpdateAsync(id, user);

      return Ok();

    }

    [HttpDelete("me")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> DeleteUserInformation()
    {
      var id = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound("User doesn't exist!");
      }

      await _userService.DeleteAsync(id);
      return Ok();
    }

    /// ===========================
    /// ========== ADMIN ==========
    /// ===========================

    [HttpGet]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Get()
    {
      var users = await _userService.GetAllAsync();
      return Ok(users);
    }

    [HttpGet("{id}")]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Get(int id)
    {
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound();
      }
      return Ok(user);
    }

    [HttpPost]
    [Authorize]
    [RequiredAccess(5)]
    public async Task<IActionResult> Post([FromBody] RegisterDto userDto)
    {
      var role = await _roleService.GetById(userDto.RoleId);
      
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

      await _userService.AddAsync(user);
      return CreatedAtAction(nameof(Get), new { id = user.Id }, user);
    }

    [HttpPut("{id}")]
    [Authorize]
    [RequiredAccess(5)]
    public async Task<IActionResult> Put(int id, [FromBody] UserDto userDto)
    {
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound();
      }
      
      var access = RequiredAccessAttribute.GetAccessLevel(User);
      if (user.Role.AccessLevel > access)
      {
        return Forbid("Can't modify user with role with access level greater than user");
      }

      if (userDto.RoleId != user.Role.Id)
      {
        var role = await _roleService.GetById(userDto.RoleId);
        if (role == null)
        {
          return NotFound();
        }

        if (role.AccessLevel > access)
        {
          return Forbid("Can't modify user with role with access level greater than user");
        }

        user.Role = role;
      }

      user.Email = userDto.Email ?? user.Email;
      user.FirstName = userDto.FirstName ?? user.FirstName;
      user.LastName = userDto.LastName ?? user.LastName;
      user.PhoneNumber = userDto.PhoneNumber ?? user.PhoneNumber;
      user.IsActive = userDto.IsActive;
      user.Adress = userDto.Adress ?? user.Adress;
      user.Zipcode = userDto.Zipcode ?? user.Zipcode;
      user.City = userDto.City ?? user.City;
      user.Country = userDto.Country ?? user.Country;

      await _userService.UpdateAsync(id, user);
      return Ok(user);
    }

    [HttpDelete("{id}")]
    [Authorize]
    public async Task<IActionResult> Delete(int id)
    {
      await _userService.DeleteAsync(id);
      return Ok();  
    }
  }
}
