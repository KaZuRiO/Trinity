using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public class UserRepository : BaseRepository<User, CoreDbContext>
  {
    public UserRepository(CoreDbContext context) : base(context)
    {
    }

    public async Task<User?> GetUserByMail(string email)
    {
      return await _dbContext.Users.FirstOrDefaultAsync(x => x.Email == email);
    }
  }
}

