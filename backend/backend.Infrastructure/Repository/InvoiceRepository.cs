using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public interface IInvoiceRepository : IBaseRepository<Invoice>
  {
  }
  public class InvoiceRepository : BaseRepository<Invoice, CoreDbContext>, IInvoiceRepository
  {
    public InvoiceRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

