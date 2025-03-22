using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using backend.API.Attributes;
using backend.API.Utilities;

namespace backend.API.Controllers
{
  [ApiController]
  [Route("[controller]")]
  public class OrdersController(IOrderService orderService, IUserService userService, IInvoiceService invoiceService) : ControllerBase
  {
    private readonly IOrderService _orderService = orderService;
    private readonly IUserService _userService = userService;
    private readonly IInvoiceService _invoiceService = invoiceService;


    /// ==========================
    /// ========== USER ==========
    /// ==========================

    [HttpGet("me")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> GetUserHistory()
    {
      var userID = UserTools.GetUserLoggedId(User);
      var orders = await _orderService.GetAllAsync(o => o.User.IsActive && o.User.Id == userID);
      return Ok(orders);
    }

    [HttpGet("me/cart")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> GetUserCart()
    {
      var id = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(id);
      if (user == null)
      {
        return NotFound("User not found");
      }
      var cart = await _orderService.GetOnceAsync(o => o.User.Id == id && o.IsValid && o.ValidateAt == null, "Invoices");
      if (cart == null)
      {
        cart = new Order()
        {
          User = user,
          IsValid = true
        };
        await _orderService.AddAsync(cart);
      }

      return Ok(cart);
    }

    [HttpGet("{id}/products")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> GetProductsOnOrder(int id)
    {
      var userID = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(userID, "Role");
      if (user == null)
      {
        return NotFound("User not found");
      }

      var invoices = await _invoiceService.GetAllAsync(i => i.Order.Id == id && i.Order.User.Id == userID, "Order,Product");
      return Ok(invoices);

    }


    /// ============================
    /// =========== ADMIN ==========
    /// ============================

    [HttpGet]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Get()
    {
      var orders = await _orderService.GetAllAsync();
      return Ok(orders);
    }

    [HttpGet("{id}")]
    [Authorize]
    [RequiredAccess(2)]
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
    [RequiredAccess(2)]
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
    [RequiredAccess(2)]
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
    [RequiredAccess(2)]
    public async Task<IActionResult> Delete(int id)
    {
      await _orderService.DeleteAsync(id);
      return Ok();
    }
  }
}
