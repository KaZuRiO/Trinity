using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IRoleService : IBaseService<Role>
    {
    }
    
    public class RoleService : BaseService<RoleRepository, Role>
    {
        public RoleService(RoleRepository repository) : base(repository)
        {
        }
    }
}