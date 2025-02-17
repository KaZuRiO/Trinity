using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class ProductRepository : BaseRepository<Product, CoreDbContext>
  {
    public ProductRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

