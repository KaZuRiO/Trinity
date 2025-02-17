using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class CategoryRepository : BaseRepository<Category, CoreDbContext>
  {
    public CategoryRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

