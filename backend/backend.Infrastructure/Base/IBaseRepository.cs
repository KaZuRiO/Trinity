using backend.Domain.Base;
using Npgsql.Replication;
using System.Linq.Expressions;

namespace backend.Infrastructure.Base
{
  public interface IBaseRepository<T> where T : BaseEntity
  {
    Task<T?> GetById(int id, string includeProperties = "");
    Task<T?> GetOnceAsync(Expression<Func<T, bool>> where, string includeProperties = "");
    Task<List<T>> GetAllAsync(
        Expression<Func<T, bool>>? filter = null,
        string includeProperties = ""
    );
    Task AddAsync(T entityToAdd);
    Task UpdateAsync(int id, T modifiedEntity);
    Task DeleteAsync(int id);
    Task<int> Count();
    Task<int> Count(Expression<Func<T, bool>> where);
  }
}
