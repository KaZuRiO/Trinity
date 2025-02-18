using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface ICategoryService : IBaseService<Category>
    {
    }
    public class CategoryService : BaseService<CategoryRepository, Category>
    {
        public CategoryService(CategoryRepository repository) : base(repository)
        {
        }
    }
}