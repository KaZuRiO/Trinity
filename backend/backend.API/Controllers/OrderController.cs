using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class OrdersController(IOrderService orderService, IUserService userService) : ControllerBase
    {
        private readonly IOrderService _orderService = orderService;
        private readonly IUserService _userService = userService;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var orders = await _orderService.GetAllAsync();
            return Ok(orders);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] OrderService orderService)
        {
            var order = await orderService.GetById(id);
            if (order == null)
            {
                return NotFound();
            }
            return Ok(order);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] OrderDto orderDto, [FromServices] OrderService orderService)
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

            await orderService.AddAsync(order);
            return CreatedAtAction(nameof(Get), new { id = order.Id }, order);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(int id, [FromBody] OrderDto orderDto, [FromServices] OrderService orderService)
        {
            var orderToModify = await orderService.GetById(id);
            if (orderToModify == null)
            {
                return NotFound();
            }
            orderToModify.IsValid = orderDto.IsValid;
            await orderService.UpdateAsync(orderToModify);
            return Ok(orderToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] OrderService orderService)
        {
            await orderService.DeleteAsync(id);
            return Ok();
        }
    }
}