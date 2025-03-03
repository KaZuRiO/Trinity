using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IInvoiceService : IBaseService<Invoice>
    {
    }
    public class InvoiceService : BaseService<IInvoiceRepository, Invoice>, IInvoiceService
    {
        public InvoiceService(IInvoiceRepository repository) : base(repository)
        {
        }
    }
}