using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public interface ICategoryRepository : IBaseRepository<Category>
  {
    Task<Category?> GetCategoryByLibelle(string name);
  }

  public class CategoryRepository : BaseRepository<Category, CoreDbContext>, ICategoryRepository
  {
    public CategoryRepository(CoreDbContext context) : base(context)
    {
    }

    public async Task<Category?> GetCategoryByLibelle(string name)
    {
      return await _dbContext.Categories.FirstOrDefaultAsync(x => x.Libelle == name);
    }
  }
}

