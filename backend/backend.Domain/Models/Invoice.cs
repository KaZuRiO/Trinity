using backend.Domain.Base;

namespace backend.Domain.Models
{
    public class Invoice : BaseEntity
    {
        public required Product Product { get; set; }
        public int Quantity { get; set; }

        public required Order Order { get; set; }
    }
}