using backend.Domain.Base;

namespace backend.Domain.Models
{
    public class Order : BaseEntity
    {
        public required User User { get; set; }

        public List<Invoice> Invoices { get; set; } = new List<Invoice>();
        public bool IsValid { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now.ToUniversalTime();

        public DateTime? ValidateAt { get; set; } = null;
    }
}