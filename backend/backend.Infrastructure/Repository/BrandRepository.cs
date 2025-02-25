using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public interface IBrandRepository : IBaseRepository<Brand>
  {
    Task<Brand?> GetBrandByLibelle(string name);
  }

  public class BrandRepository : BaseRepository<Brand, CoreDbContext>, IBrandRepository
  {
    public BrandRepository(CoreDbContext context) : base(context)
    {
    }

    public async Task<Brand?> GetBrandByLibelle(string name)
    {
      return await _dbContext.Brands.FirstOrDefaultAsync(x => x.Libelle == name);
    }
  }
}
