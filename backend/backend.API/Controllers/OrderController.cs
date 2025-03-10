using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using backend.API.Attributes;
using System.Security.Claims;

namespace backend.API.Controllers
{
  [ApiController]
  [Route("[controller]")]
  public class OrdersController(IOrderService orderService, IUserService userService) : ControllerBase
  {
    private readonly IOrderService _orderService = orderService;
    private readonly IUserService _userService = userService;

    [HttpGet]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Get()
    {
      var orders = await _orderService.GetAllAsync();
      return Ok(orders);
    }

    [HttpGet("user")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> GetByUser()
    {
      var userID = int.TryParse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value, out int id) ? id : -1;
      var orders = await _orderService.GetAllAsync(o => o.User.IsActive && o.User.Id == userID);
      return Ok(orders);
    }

    [HttpGet("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Get(int id)
    {
      var order = await _orderService.GetById(id);
      if (order == null)
      {
        return NotFound();
      }
      return Ok(order);
    }

    [HttpPost]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Post([FromBody] OrderDto orderDto)
    {
      var user = await _userService.GetById(orderDto.UserId);
      if (user == null)
      {
        return NotFound();
      }

      var order = new Order
      {
        User = user,
        IsValid = orderDto.IsValid
      };

      await _orderService.AddAsync(order);
      return CreatedAtAction(nameof(Get), new { id = order.Id }, order);
    }

    [HttpPut("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Put(int id, [FromBody] OrderDto orderDto)
    {
      var orderToModify = await _orderService.GetById(id);
      if (orderToModify == null)
      {
        return NotFound();
      }
      orderToModify.IsValid = orderDto.IsValid;
      await _orderService.UpdateAsync(id, orderToModify);
      return Ok(orderToModify);
    }

    [HttpDelete("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Delete(int id)
    {
      await _orderService.DeleteAsync(id);
      return Ok();
    }
  }
}
