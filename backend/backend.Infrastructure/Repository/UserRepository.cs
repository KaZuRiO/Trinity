using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class UserRepository : BaseRepository<User, CoreDbContext>
  {
    public UserRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

