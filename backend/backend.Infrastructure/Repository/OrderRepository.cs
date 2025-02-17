using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class OrderRepository : BaseRepository<Order, CoreDbContext>
  {
    public OrderRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

