using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IBrandService : IBaseService<Brand>
    {
        Task<Brand?> GetBrandByLibelle(string name);
    }

    public class BrandService : BaseService<IBrandRepository, Brand>, IBrandService
    {
        public BrandService(IBrandRepository repository) : base(repository)
        {
        }

        public async Task<Brand?> GetBrandByLibelle(string name)
        {
            return await _repository.GetBrandByLibelle(name);
        }
    }
}