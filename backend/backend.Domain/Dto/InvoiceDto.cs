namespace backend.Domain.Dto
{
  public class InvoiceDto
  {
    public required int ProductId { get; set; }
    public required int Quantity { get; set; }
    public required int OrderId { get; set; }
  }

  public class UpdateInvoiceDto
  {
    public required int Quantity { get; set; }
  }
}
