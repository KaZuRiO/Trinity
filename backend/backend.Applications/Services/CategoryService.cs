using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;
using backend.Domain.Dto;
namespace backend.Applications.Service
{
  public interface ICategoryService : IBaseService<Category>
  {
    Task<Category?> GetCategoryByLibelle(string name);
    List<EfficientElementDto> MostEfficient(int limit);
  }
  public class CategoryService : BaseService<ICategoryRepository, Category>, ICategoryService
  {
    public CategoryService(ICategoryRepository repository) : base(repository)
    {
    }

    public async Task<Category?> GetCategoryByLibelle(string name)
    {
      return await _repository.GetCategoryByLibelle(name);
    }

    public List<EfficientElementDto> MostEfficient(int limit)
    {
      return _repository.MostEfficient(limit);
    }
  }
}
