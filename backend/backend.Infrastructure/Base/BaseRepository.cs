using backend.Domain.Base;
using backend.Infrastructure.Database;
using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Base
{
  public class BaseRepository<TEntity, TContext> : IBaseRepository<TEntity>
    where TEntity : BaseEntity
    where TContext : CoreDbContext
  {
    protected readonly TContext _dbContext;

    public BaseRepository(TContext context)
    {
      _dbContext = context;
    }

    public async Task<TEntity?> GetById(int id)
    {
      try
      {
        return await _dbContext.Set<TEntity>().FindAsync(id);
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entity: {ex.Message}");
      }
    }

    public async Task<List<TEntity>> GetAllAsync()
    {
      try
      {
        return await _dbContext.Set<TEntity>().AsNoTracking().ToListAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entities: {ex.Message}");
      }
    }


    public async Task<List<TEntity>> GetAllAsync(Expression<Func<TEntity, bool>> where)
    {
      try
      {
        return await _dbContext.Set<TEntity>().AsNoTracking().Where(where).ToListAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entities: {ex.Message}");
      }
    }
  }
}

