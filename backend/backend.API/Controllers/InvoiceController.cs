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
  public class InvoicesController(IInvoiceService invoiceService, IProductService productService, IOrderService orderService) : ControllerBase
  {
    private readonly IInvoiceService _invoiceService = invoiceService;
    private readonly IProductService _productService = productService;
    private readonly IOrderService _orderService = orderService;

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
      var product = await _productService.GetById(invoiceDto.ProductId);
      if (product == null)
      {
        return NotFound();
      }

      var order = await _orderService.GetById(invoiceDto.OrderId);
      if (order == null)
      {
        return NotFound();
      }

      var invoice = new Invoice
      {
        Product = product,
        Quantity = invoiceDto.Quantity,
        Order = order
      };

      await _invoiceService.AddAsync(invoice);
      return CreatedAtAction(nameof(Get), new { id = invoice.Id }, invoice);
    }

    [HttpPut("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Put(int id, [FromBody] InvoiceDto invoiceDto)
    {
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
      await _invoiceService.DeleteAsync(id);
      return Ok();
    }
  }
}
