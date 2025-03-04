using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;
using backend.Domain.Dto;

namespace backend.Applications.Service
{
  public interface IProductService : IBaseService<Product>
  {
    List<EfficientElementDto> MostEfficientProducts(int number);
    List<EfficientElementDto> WorstEfficientProducts(int number);
    Task<List<Product>> GetAll();
  }

  public class ProductService : BaseService<IProductRepository, Product>, IProductService
  {
    public ProductService(IProductRepository repository) : base(repository)
    {
    }

    public List<EfficientElementDto> MostEfficientProducts(int number)
    {
      return _repository.MostEfficientProducts(number);
    }

    public List<EfficientElementDto> WorstEfficientProducts(int number)
    {
      return _repository.WorstEfficientProducts(number);
    }

    public async Task<List<Product>> GetAll()
    {
      return await _repository.GetAll();
    }
  }
}
