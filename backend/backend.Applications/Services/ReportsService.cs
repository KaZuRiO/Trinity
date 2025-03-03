using backend.Domain.Dto;

namespace backend.Applications.Service
{
  public interface IReportsService
  {
    Task<ClientTypeDto> ClientTypeKpiData();
    List<EfficientElementDto> MostEfficientProductsKpiData();
    List<EfficientElementDto> WorstEfficientProductsKpiData();
  }

  public class ReportsService : IReportsService
  {
    private readonly IUserService _userService;
    private readonly IProductService _productService;
    private readonly IInvoiceService _invoiceService;

    public ReportsService(
        IUserService userService,
        IProductService productService,
        IInvoiceService invoiceService
        )
    {
      _userService = userService;
      _productService = productService;
      _invoiceService = invoiceService;
    }

    public async Task<ClientTypeDto> ClientTypeKpiData()
    {
      var result = new ClientTypeDto();

      result.TotalUsers = await _userService.Count();
      result.ClientWithoutOrders = await _userService.Count(u => !u.Orders.Any());
      result.ClientsWithOneOrder = await _userService.Count(u => u.Orders.Count == 1);

      var monthAgo = DateTime.UtcNow.AddMonths(-2);
      result.OldClients = await _userService.Count(u => u.Orders.All(o => o.ValidateAt < monthAgo));
      result.RegularClients = await _userService.Count(u => u.Orders.Any(o => o.ValidateAt > monthAgo));

      return result;
    }

    public List<EfficientElementDto> MostEfficientProductsKpiData()
    {
      return _productService.MostEfficientProducts(5);
    }

    public List<EfficientElementDto> WorstEfficientProductsKpiData()
    {
      return _productService.WorstEfficientProducts(5);
    }
  }
}
