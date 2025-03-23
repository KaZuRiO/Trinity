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
  public class InvoicesController(IInvoiceService invoiceService, IProductService productService, IOrderService orderService, IUserService userService) : ControllerBase
  {
    private readonly IInvoiceService _invoiceService = invoiceService;
    private readonly IProductService _productService = productService;
    private readonly IOrderService _orderService = orderService;
    private readonly IUserService _userService = userService;

    /// ==========================================================
    /// ========================== USER ==========================
    /// ==========================================================

    // A voir ce que l'utilateur aurait besoin


    /// ==========================================================
    /// ========================= ADMIN ==========================
    /// ==========================================================

    [HttpGet]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Get()
    {
      var invoices = await _invoiceService.GetAllAsync();
      return Ok(invoices);
    }

    [HttpGet("{id}")]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Get(int id)
    {
      var invoice = await _invoiceService.GetById(id);
      if (invoice == null)
      {
        return NotFound();
      }
      return Ok(invoice);
    }

    [HttpPost]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Post([FromBody] InvoiceDto invoiceDto)
    {

      var userID = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetById(userID, "Role");
      if (user == null)
      {
        return NotFound("User doesn't exist!");
      }

      var canAdd = user.Role.AccessLevel > 1;

      var product = await _productService.GetById(invoiceDto.ProductId);
      if (product == null)
      {
        return NotFound();
      }

      var order = await _orderService.GetById(invoiceDto.OrderId, "User");
      if (order == null)
      {
        return NotFound();
      }

      if (!canAdd && order.User.Id != userID)
      {
        return Forbid("Order doesn't exist!");
      }

      // Check if invoices exists
      var invoice = await _invoiceService.GetOnceAsync(i => i.Product.Id == invoiceDto.ProductId && i.Order.Id == invoiceDto.OrderId);
      if (invoice == null)
      {

        invoice = new Invoice
        {
          Product = product,
          Quantity = invoiceDto.Quantity,
          Order = order
        };
        await _invoiceService.AddAsync(invoice);
        return CreatedAtAction(nameof(Get), new { id = invoice.Id }, invoice);

      }
      else
      {
        invoice.Quantity += invoiceDto.Quantity;
        await _invoiceService.UpdateAsync(invoice.Id, invoice);
        return Ok(invoice);
      }

    }

    [HttpPut("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Put(int id, [FromBody] UpdateInvoiceDto invoiceDto)
    {
      var userID = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetOnceAsync(u => u.Id == userID, "Role");
      if (user == null)
      {
        return NotFound("User doesn't exist!");
      }

      var canUpdate = user.Role.AccessLevel > 1;
      if (!canUpdate)
      {
        var invoice = await _invoiceService.GetOnceAsync(i => i.Order.User.Id == userID && i.Id == id);
        if (invoice == null)
        {
          return Forbid("Invoice doesn't exist!");
        }
      }

      var invoiceToModify = await _invoiceService.GetById(id);
      if (invoiceToModify == null)
      {
        return NotFound();
      }
      invoiceToModify.Quantity = invoiceDto.Quantity;
      await _invoiceService.UpdateAsync(id, invoiceToModify);
      return Ok(invoiceToModify);
    }

    [HttpDelete("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Delete(int id)
    {
      var userID = UserTools.GetUserLoggedId(User);
      var user = await _userService.GetOnceAsync(u => u.Id == userID, "Role");
      if (user == null)
      {
        return NotFound("User doesn't exist!");
      }

      var canDelete = user.Role.AccessLevel > 1;
      if (!canDelete)
      {
        var invoice = await _invoiceService.GetOnceAsync(i => i.Order.User.Id == userID && i.Id == id);
        if (invoice == null)
        {
          return Forbid("Invoice doesn't exist!");
        }
      }

      await _invoiceService.DeleteAsync(id);
      return Ok();
    }
  }
}
