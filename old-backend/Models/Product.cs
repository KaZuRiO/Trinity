namespace backend.Models
{
    public class Product
    {
        public int Id { get; set; }
        public required string Name { get; set; }
        public int Price { get; set; }
        public required string NutritionalInfo { get; set; }
        public int QuantityInStock { get; set; }
        public required Category Category { get; set; }
        public required Brand Brand { get; set; }
        public string? Picture { get; set; }

        public required string Barcode { get; set; }

        public List<Invoice> Invoices { get; set; } = new List<Invoice>();

    }
}
