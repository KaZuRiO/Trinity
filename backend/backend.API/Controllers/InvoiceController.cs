using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class InvoicesController(IInvoiceService invoiceService, IProductService productService, IOrderService orderService) : ControllerBase
    {
        private readonly IInvoiceService _invoiceService = invoiceService;
        private readonly IProductService _productService = productService;
        private readonly IOrderService _orderService = orderService;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var invoices = await _invoiceService.GetAllAsync();
            return Ok(invoices);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] InvoiceService invoiceService)
        {
            var invoice = await invoiceService.GetById(id);
            if (invoice == null)
            {
                return NotFound();
            }
            return Ok(invoice);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] InvoiceDto invoiceDto, [FromServices] InvoiceService invoiceService)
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

            await invoiceService.AddAsync(invoice);
            return CreatedAtAction(nameof(Get), new { id = invoice.Id }, invoice);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(int id, [FromBody] InvoiceDto invoiceDto, [FromServices] InvoiceService invoiceService)
        {
            var invoiceToModify = await invoiceService.GetById(id);
            if (invoiceToModify == null)
            {
                return NotFound();
            }
            invoiceToModify.Quantity = invoiceDto.Quantity;
            await invoiceService.UpdateAsync(invoiceToModify);
            return Ok(invoiceToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] InvoiceService invoiceService)
        {
            await invoiceService.DeleteAsync(id);
            return Ok();
        }
    }
}