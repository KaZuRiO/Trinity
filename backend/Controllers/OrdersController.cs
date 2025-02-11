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
    public class OrdersController : ControllerBase
    {
        private readonly AppDbContext _context;
        public OrdersController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var orders = _context.Orders
                .Include(o => o.User)
                .Include(o => o.Invoices)
                .ToList();
            return Ok(orders);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var order = _context.Orders
                .Include(o => o.User)
                .Include(o => o.Invoices)
                .FirstOrDefault(o => o.Id == id);
            if (order == null)
            {
                return NotFound();
            }
            return Ok(order);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Post([FromBody] OrderDto orderDto)
        {
            var user = _context.Users.Find(orderDto.UserId);
            if (user == null)
            {
                return BadRequest();
            }

            var order = new Order
            {
                User = user,
                IsValid = orderDto.IsValid
            };
            _context.Orders.Add(order);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = order.Id }, order);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Put(int id, [FromBody] OrderDto order)
        {
            var orderToModify = _context.Orders.Find(id);
            if (orderToModify == null)
            {
                return BadRequest();
            }
            orderToModify.IsValid = order.IsValid;
            _context.Orders.Update(orderToModify);
            _context.SaveChanges();
            return Ok(orderToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Delete(int id)
        {
            var order = _context.Orders.Find(id);
            if (order == null)
            {
                return NotFound();
            }
            _context.Orders.Remove(order);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
