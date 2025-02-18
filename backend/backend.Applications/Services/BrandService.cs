using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IBrandService : IBaseService<Brand>
    {
    }

    public class BrandService : BaseService<BrandRepository, Brand>, IBrandService
    {
        public BrandService(BrandRepository repository) : base(repository)
        {
        }
    }
}