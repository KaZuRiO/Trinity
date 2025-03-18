using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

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

  }
}

