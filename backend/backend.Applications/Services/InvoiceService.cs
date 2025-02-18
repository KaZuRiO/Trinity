using backend.Applications.Base;
using backend.Domain.Models;
using backend.Infrastructure.Repository;

namespace backend.Applications.Service
{
    public interface IInvoiceService : IBaseService<Invoice>
    {
    }
    public class InvoiceService : BaseService<InvoiceRepository, Invoice>
    {
        public InvoiceService(InvoiceRepository repository) : base(repository)
        {
        }
    }
}