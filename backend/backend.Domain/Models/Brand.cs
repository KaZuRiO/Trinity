using backend.Domain.Base;

namespace backend.Domain.Models
{
    public class Brand : BaseEntity
    {
        public required string Libelle { get; set; }
        public List<Product> Products { get; set; } = new List<Product>();
    }
}