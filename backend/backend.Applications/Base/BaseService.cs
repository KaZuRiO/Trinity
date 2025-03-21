using backend.Domain.Base;
using System.Linq.Expressions;
using backend.Infrastructure.Base;

namespace backend.Applications.Base
{
  public class BaseService<TRepository, TEntity> : IBaseService<TEntity>
    where TRepository : IBaseRepository<TEntity>
    where TEntity : BaseEntity
  {
    protected readonly TRepository _repository;

    public BaseService(TRepository repository)
    {
      _repository = repository;
    }

    public async Task<TEntity?> GetById(int id, string includeProperties = "")
    {
      return await _repository.GetById(id, includeProperties);
    }

    public async Task<List<TEntity>> GetAllAsync(
      Expression<Func<TEntity, bool>>? filter = null,
      string includeProperties = ""
        )
    {
      return await _repository.GetAllAsync(filter, includeProperties);
    }

    public async Task<TEntity?> GetOnceAsync(Expression<Func<TEntity, bool>>? filter = null, string includeProperties = "")
    {
      return await _repository.GetOnceAsync(filter, includeProperties);
    }

    public async Task AddAsync(TEntity entity)
    {
      await _repository.AddAsync(entity);
    }

    public async Task UpdateAsync(int id, TEntity entity)
    {
      await _repository.UpdateAsync(id, entity);
    }

    public async Task DeleteAsync(int id)
    {
      await _repository.DeleteAsync(id);
    }

    public async Task<int> Count()
    {
      return await _repository.Count();
    }

    public async Task<int> Count(Expression<Func<TEntity, bool>> where)
    {
      return await _repository.Count(where);
    }

  }
}
