using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public interface IProductRepository : IBaseRepository<Product>
  {
  }
  public class ProductRepository : BaseRepository<Product, CoreDbContext>, IProductRepository
  {
    public ProductRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

