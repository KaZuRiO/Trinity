using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public class BrandService : BaseService<BrandRepository, Brand>
    {
        public BrandService(BrandRepository repository) : base(repository)
        {
        }
    }
}