using backend.Domain.Models;
using backend.Infrastructure.Database;

namespace backend.Infrastructure.Repository
{
  public class OrderRepository : BaseRepository<Order, CoreDbContext>
  {
  }
}

