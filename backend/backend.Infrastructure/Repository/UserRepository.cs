using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Repository
{
  public interface IUserRepository : IBaseRepository<User>
  {
    Task<User?> GetUserByMail(string email);
  }
  public class UserRepository : BaseRepository<User, CoreDbContext>, IUserRepository
  {
    public UserRepository(CoreDbContext context) : base(context)
    {
    }

    public async Task<User?> GetUserByMail(string email)
    {
      return await _dbContext.Set<User>().Include(x => x.Role).FirstOrDefaultAsync(x => x.Email == email);
    }

    public override async Task<List<User>> GetAllAsync()
    {
      return await _dbContext.Set<User>()
        .Include(x => x.Role)
        .AsNoTracking()
        .ToListAsync();
    }
  }
}

