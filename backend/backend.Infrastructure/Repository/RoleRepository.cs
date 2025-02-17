using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class RoleRepository : BaseRepository<Role, CoreDbContext>
  {
    public RoleRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

