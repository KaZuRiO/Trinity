using backend.Domain.Models;
using backend.Infrastructure.Database;

namespace backend.Infrastructure.Repository
{
  public class UserRepository : BaseRepository<User, CoreDbContext>
  {
  }
}

