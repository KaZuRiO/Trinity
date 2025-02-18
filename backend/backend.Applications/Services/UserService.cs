using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IUserService : IBaseService<User>
    {
    }
    public class UserService : BaseService<UserRepository, User>
    {
        public UserService(UserRepository repository) : base(repository)
        {
        }
    }
}