using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public interface IOrderRepository : IBaseRepository<Order>
  {
  }
  public class OrderRepository : BaseRepository<Order, CoreDbContext>, IOrderRepository
  {
    public OrderRepository(CoreDbContext context) : base(context)
    {
    }

    public async Task<List<Order>> GetAllAsync(Expression<Func<Order, bool>> where)
    {
      try
      {
        return await _dbContext.Set<Order>()
          .AsNoTracking()
          .Include(o => o.Invoices)
          .Where(where)
          .ToListAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entities: {ex.Message}");
      }
    }
  }
}

