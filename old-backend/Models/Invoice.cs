namespace backend.Models
{
    public class Invoice
    {
        public int Id { get; set; }
        public required Product Product { get; set; }
        public int Quantity { get; set; }

        public required Order Order { get; set; }
    }
}
