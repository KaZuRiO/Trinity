using backend.Domain.Base;
using System.Linq.Expressions;
namespace backend.Applications.Base
{
  public interface IBaseService<T> where T : BaseEntity
  {
    Task<T?> GetById(int id, string includeProperties = "");
    Task<T?> GetOnceAsync(Expression<Func<T, bool>>? filter = null, string includeProperties = "");
    Task<List<T>> GetAllAsync(
        Expression<Func<T, bool>>? filter = null,
        string includeProperties = ""
    );
    Task AddAsync(T entity);
    Task UpdateAsync(int id, T entity);
    Task DeleteAsync(int id);
    Task<int> Count();
    Task<int> Count(Expression<Func<T, bool>> where);
  }
}
