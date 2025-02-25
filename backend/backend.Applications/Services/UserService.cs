using System.Security.Cryptography.X509Certificates;
using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IUserService : IBaseService<User>
    {
        Task<User?> GetUserByMail(string email);
    }

    public class UserService : BaseService<UserRepository, User>, IUserService
    {
        private readonly UserRepository _userRepository;

        public UserService(UserRepository repository) : base(repository)
        {
            _userRepository = repository;
        }

        public async Task<User?> GetUserByMail(string email)
        {
            return await _userRepository.GetUserByMail(email);
        }
    }
}