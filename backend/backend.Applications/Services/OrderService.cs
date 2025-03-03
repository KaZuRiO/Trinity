using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IOrderService : IBaseService<Order>
    {
    }
    public class OrderService : BaseService<IOrderRepository, Order>, IOrderService
    {
        public OrderService(IOrderRepository repository) : base(repository)
        {
        }
    }
}