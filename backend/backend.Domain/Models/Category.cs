using backend.Domain.Base;

namespace backend.Domain.Models
{
    public class Category : BaseEntity
    {
        public required string Libelle { get; set; }

        public List<Product> Products { get; set; } = new List<Product>();
    }
}