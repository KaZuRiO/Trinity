using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IProductService : IBaseService<Product>
    {
    }
    
    public class ProductService : BaseService<ProductRepository, Product>
    {
        public ProductService(ProductRepository repository) : base(repository)
        {
        }
    }
}