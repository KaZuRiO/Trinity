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
    public class InvoicesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public InvoicesController(AppDbContext context) {
            _context = context;
        }

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var invoices = _context.Invoices
                .Include(i => i.Product)
                .Include(i => i.Order)
                .ToList();
            return Ok(invoices);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var invoice = _context.Invoices
                .Include(i => i.Product)
                .Include(i => i.Order)
                .FirstOrDefault(i => i.Id == id);
            if (invoice == null)
            {
                return NotFound();
            }
            return Ok(invoice);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Post([FromBody] InvoiceDto invoiceDto)
        {
            var product = _context.Products.Find(invoiceDto.ProductId);
            if (product == null)
            {
                return BadRequest();
            }

            var order = _context.Orders.Find(invoiceDto.OrderId);
            if (order == null)
            {
                return BadRequest();
            }

            var invoice = new Invoice
            {
                Product = product,
                Quantity = invoiceDto.Quantity,
                Order = order
            };

            _context.Invoices.Add(invoice);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = invoice.Id }, invoice);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Put(int id, [FromBody] InvoiceDto invoice)
        {
            var invoiceToModify = _context.Invoices.Find(id);
            if (invoiceToModify == null)
            {
                return BadRequest();
            }
   
            invoiceToModify.Quantity = invoice.Quantity;
            _context.Invoices.Update(invoiceToModify);
            _context.SaveChanges();
            return Ok(invoiceToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Delete(int id)
        {
            var invoice = _context.Invoices.Find(id);
            if (invoice == null)
            {
                return NotFound();
            }
            _context.Invoices.Remove(invoice);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
