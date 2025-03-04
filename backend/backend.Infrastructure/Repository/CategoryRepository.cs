using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using Microsoft.EntityFrameworkCore;
using backend.Domain.Dto;

namespace backend.Infrastructure.Repository
{
  public interface ICategoryRepository : IBaseRepository<Category>
  {
    Task<Category?> GetCategoryByLibelle(string name);
    List<EfficientElementDto> MostEfficient(int limit);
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

    public List<EfficientElementDto> MostEfficient(int limit)
    {
      return Efficient(limit)
        .OrderByDescending(c => c.Quantity)
        .ToList();
    }

    public IQueryable<EfficientElementDto> Efficient(int limit)
    {
      if (limit < 1)
      {
        throw new Exception("Limit can't be leaser than 1");
      }

      return _dbContext.Categories
        .Include(i => i.Products)
        .ThenInclude(i => i.Invoices)
        .Select(c => new EfficientElementDto()
        {
          Name = c.Libelle,
          Quantity = c.Products.Sum(p => p.Invoices.Sum(i => i.Quantity))
        }
            )
        .Take(limit)
        .AsQueryable();
    }

  }
}

