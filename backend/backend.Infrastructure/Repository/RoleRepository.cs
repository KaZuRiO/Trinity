using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public interface IRoleRepository : IBaseRepository<Role>
  {
  }
  public class RoleRepository : BaseRepository<Role, CoreDbContext>, IRoleRepository
  {
    public RoleRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

