using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public interface IBrandRepository : IBaseRepository<Brand>
  {
  }

  public class BrandRepository : BaseRepository<Brand, CoreDbContext>, IBrandRepository
  {
    public BrandRepository(CoreDbContext context) : base(context)
    {
    }
  }
}
