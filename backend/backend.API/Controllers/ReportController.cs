using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.API.Attributes;
using backend.Applications.Service;

namespace backend.API.Controllers
{
  [ApiController]
  [Route("[controller]")]
  public class ReportsController(IReportsService reportsServices) : ControllerBase
  {
    private readonly IReportsService _reportsService = reportsServices;
    /*
        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Index([FromQuery] string kpi)
        {
          switch (kpi)
          {
            case "client_type":
              return ClientTypeKpi();
            case "most_efficient_categories":
              return MostEfficientCategoriesKpi();
            case "most_efficient_products":
              return MostEfficientProductsKpi();
            case "worst_efficient_products":
              return WorstEfficientProductsKpi();
            case "trend":
              return TrendKpi();
            default:
              return BadRequest("Unknow KPI");

          }
        }

            private IActionResult ClientTypeKpi()
            {
              var users = _context.Users.Include(u => u.Orders).ToList();

              var clientsWithoutOrders = users.Count(u => !u.Orders.Any());
              var clientsWithOneOrder = users.Count(u => u.Orders.Count == 1);

              var MonthsAgo = DateTime.UtcNow.AddMonths(-2);
              var oldClients = users.Count(u => u.Orders.Any(o => o.ValidateAt < MonthsAgo));
              var regularClients = users.Count(u => u.Orders.Any(o => o.ValidateAt > MonthsAgo));

              var result = new
              {
                TotalUsers = users.Count,
                ClientsWithoutOrders = clientsWithoutOrders,
                clientsWithOneOrder,
                OldClients = oldClients,
                RegularClients = regularClients
              };

              return Ok(result);
            }

            private IActionResult MostEfficientCategoriesKpi()
            {
              var categories = _context.Invoices;
              var result = categories.GroupBy(i => i.Product.Category)
                  .Select(g => new
                  {
                    Name = g.Key.Libelle,
                    Quantity = g.Sum(i => i.Quantity)
                  })
                  .OrderByDescending(c => c.Quantity)
                  .Take(5)
                  .ToList();

              return Ok(result);

            }

            private IActionResult MostEfficientProductsKpi()
            {
              var mostProducts = _context.Products
                  .Include(p => p.Invoices).ThenInclude(i => i.Order)
                  .Select(p => new
                  {
                    p.Name,
                    Quantity = p.Invoices
                          .Where(i => i.Order.IsValid && i.Order.ValidateAt != null)
                          .Sum(i => i.Quantity)
                  })
                  .OrderByDescending(p => p.Quantity)
                  .Take(5)
                  .ToList();
              return Ok(mostProducts);
            }

            private IActionResult WorstEfficientProductsKpi()
            {
              var worstProducts = _context.Products
                  .Include(p => p.Invoices)
                  .Select(p => new
                  {
                    p.Name,
                    Quantity = p.Invoices
                          .Where(i => i.Order.IsValid && i.Order.ValidateAt != null)
                          .Sum(i => i.Quantity)
                  })
                  .OrderBy(p => p.Quantity)
                  .Take(5)
                  .ToList();
              return Ok(worstProducts);
            }

            private IActionResult TrendKpi()
            {
              var orders = _context.Orders.Where(o => o.IsValid
              && o.ValidateAt != null
              && o.ValidateAt > DateTime.UtcNow.AddDays(-7))
                  .ToList();

              var trend = new Dictionary<string, int>();
              for (int i = 0; i < 7; i++)
              {
                var downDate = DateTime.UtcNow.AddDays(-i - 1);
                var upDate = DateTime.UtcNow.AddDays(-i);
                var count = orders.Count(o => o.ValidateAt < upDate && o.ValidateAt > downDate);
                trend.Add($"day{i}", count);
              }


              return Ok(trend);
            }
          */
  }
}
