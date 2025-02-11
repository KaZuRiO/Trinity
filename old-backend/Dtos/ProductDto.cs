namespace backend.Dtos
{
    public class ProductDto
    {
        public required string Name { get; set; }
        public int Price { get; set; }
        public required string NutritionalInfo { get; set; }
        public int QuantityInStock { get; set; }
        public required int CategoryId { get; set; }
        public required int BrandId { get; set; }
        public string? Picture { get; set; }
        public required string Barcode { get; set; }
    }
}
