using backend.Domain.Models;
using backend.Infrastructure.Database;
using backend.Infrastructure.Base;

namespace backend.Infrastructure.Repository
{
  public class InvoiceRepository : BaseRepository<Invoice, CoreDbContext>
  {
    public InvoiceRepository(CoreDbContext context) : base(context)
    {
    }
  }
}

