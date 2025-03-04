using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using backend.Domain.Dto;
using System.Linq;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public interface IProductRepository : IBaseRepository<Product>
  {
    List<EfficientElementDto> MostEfficientProducts(int number);
    List<EfficientElementDto> WorstEfficientProducts(int number);
    Task<List<Product>> GetAll();
  }

  public class ProductRepository : BaseRepository<Product, CoreDbContext>, IProductRepository
  {
    public ProductRepository(CoreDbContext context) : base(context)
    {
    }

    public List<EfficientElementDto> MostEfficientProducts(int number)
    {
      return EfficientProducts(number)
        .OrderByDescending(p => p.Quantity)
        .ToList();
    }

    public List<EfficientElementDto> WorstEfficientProducts(int number)
    {
      return EfficientProducts(number)
        .OrderBy(p => p.Quantity)
        .ToList();
    }


    private IQueryable<EfficientElementDto> EfficientProducts(int number)
    {

      if (number < 1)
      {
        throw new Exception("Can take less than one product");
      }


      return _dbContext.Products
        .Select(p => new EfficientElementDto()
        {
          Name = p.Name,
          Quantity = p.Invoices
          .Where(i => i.Order.IsValid && i.Order.ValidateAt != null)
          .Sum(i => i.Quantity)
        })
                .Take(number)
                .AsQueryable();
    }

    public async Task<List<Product>> GetAll()
    {
      return await _dbContext.Products
          .AsNoTracking()
          .Include(p => p.Brand)
          .Include(p => p.Category)
          .ToListAsync();
    }

  }
}

