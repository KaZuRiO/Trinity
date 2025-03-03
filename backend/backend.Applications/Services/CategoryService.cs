using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface ICategoryService : IBaseService<Category>
    {
        Task<Category?> GetCategoryByLibelle(string name);
    }
    public class CategoryService : BaseService<ICategoryRepository, Category> , ICategoryService
    {
        public CategoryService(ICategoryRepository repository) : base(repository)
        {
        }

        public async Task<Category?> GetCategoryByLibelle(string name)
        {
            return await _repository.GetCategoryByLibelle(name);
        }
    }
}