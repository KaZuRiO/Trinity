using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class BrandRepository : BaseRepository<Brand, CoreDbContext>
  {
    public BrandRepository(CoreDbContext context) : base(context)
    {
    }
  }
}
