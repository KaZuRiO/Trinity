namespace backend.Models
{
    public class Category
    {
        public int Id { get; set; }
        public required string Libelle { get; set; }

        public List<Product> Products { get; set; } = new List<Product>();

    }
}
