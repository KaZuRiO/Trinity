namespace backend.Domain.Dto
{
  public class ClientTypeDto
  {
    public int TotalUsers { get; set; }
    public int ClientWithoutOrders { get; set; }
    public int ClientsWithOneOrder { get; set; }
    public int OldClients { get; set; }
    public int RegularClients { get; set; }
  }

  public class EfficientElementDto
  {
    public string Name { get; set; } = String.Empty;
    public int Quantity { get; set; }
  }
}
