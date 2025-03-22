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

    public async Task<TEntity?> GetById(int id, string includeProperties = "")
    {
      try
      {
        var query = _dbContext.Set<TEntity>().AsQueryable();

        foreach (var includeProperty in includeProperties.Split(',', StringSplitOptions.RemoveEmptyEntries))
        {
          query = query.Include(includeProperty);
        }

        return await query.FirstOrDefaultAsync(e => e.Id == id);
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entity: {ex.Message}");
      }
    }

    public virtual async Task<List<TEntity>> GetAllAsync(
        Expression<Func<TEntity, bool>>? filter = null,
        string includeProperties = ""
    )
    {
      try
      {
        var query = _dbContext.Set<TEntity>().AsNoTracking().AsQueryable();

        foreach (var includeProperty in includeProperties.Split(',', StringSplitOptions.RemoveEmptyEntries))
        {
          query = query.Include(includeProperty.Trim());
        }

        if (filter != null)
        {
          query = query.Where(filter);
        }

        return await query.ToListAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entities: {ex.Message}");
      }
    }

    public async Task<TEntity?> GetOnceAsync(Expression<Func<TEntity, bool>> filter, string includeProperties = "")
    {
      try
      {
        var query = _dbContext.Set<TEntity>().AsNoTracking().AsQueryable();

        if (filter != null)
        {
          query = query.Where(filter);
        }


        foreach (var includeProperty in includeProperties.Split(",", StringSplitOptions.RemoveEmptyEntries))
        {
          query = query.Include(includeProperty);
        }

        return await query.FirstOrDefaultAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when fetching entity: {ex.Message}");
      }
    }

    public async Task AddAsync(TEntity entityToAdd)
    {
      try
      {
        await _dbContext.Set<TEntity>().AddAsync(entityToAdd);
        await _dbContext.SaveChangesAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when adding entity: {ex.Message}");
      }
    }

    public async Task UpdateAsync(int id, TEntity modifiedEntity)
    {
      try
      {
        var entity = await GetById(id);
        if (entity == null)
        {
          throw new Exception("Not found");
        }
        _dbContext.Entry(entity).CurrentValues.SetValues(modifiedEntity);
        await _dbContext.SaveChangesAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when updating entity: {ex.Message}");
      }
    }

    public async Task DeleteAsync(int id)
    {
      try
      {
        var entityToDelete = await _dbContext.Set<TEntity>().FindAsync(id);
        if (entityToDelete == null)
        {
          throw new Exception("Entity not found");
        }
        _dbContext.Set<TEntity>().Remove(entityToDelete);
        await _dbContext.SaveChangesAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when deleting entity: {ex.Message}");
      }
    }

    public async Task<int> Count()
    {
      try
      {
        return await _dbContext.Set<TEntity>().AsNoTracking().CountAsync();
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when counting entity: {ex.Message}");
      }
    }

    public async Task<int> Count(Expression<Func<TEntity, bool>> where)
    {
      try
      {
        return await _dbContext.Set<TEntity>().AsNoTracking().CountAsync(where);
      }
      catch (Exception ex)
      {
        throw new Exception($"Error when counting entity: {ex.Message}");
      }
    }
  }
}

