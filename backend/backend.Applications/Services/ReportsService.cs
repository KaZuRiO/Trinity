using backend.Domain.Dto;

namespace backend.Applications.Service
{
  public interface IReportsService
  {
    Task<ClientTypeDto> ClientTypeKpiData();
    List<EfficientElementDto> MostEfficientProductsKpiData();
    List<EfficientElementDto> WorstEfficientProductsKpiData();
    List<EfficientElementDto> MostEfficientCategoriesKpiData();
    Task<Dictionary<string, int>> TrendKpiData();
  }

  public class ReportsService : IReportsService
  {
    private readonly IUserService _userService;
    private readonly IProductService _productService;
    private readonly IInvoiceService _invoiceService;
    private readonly ICategoryService _categoryService;
    private readonly IOrderService _orderService;

    public ReportsService(
        IUserService userService,
        IProductService productService,
        IInvoiceService invoiceService,
        ICategoryService categoryService,
        IOrderService orderService
        )
    {
      _userService = userService;
      _productService = productService;
      _invoiceService = invoiceService;
      _categoryService = categoryService;
      _orderService = orderService;
    }

    public async Task<ClientTypeDto> ClientTypeKpiData()
    {
      var monthAgo = DateTime.UtcNow.AddMonths(-2);
      var result = new ClientTypeDto()
      {
        TotalUsers = await _userService.Count(),
        ClientWithoutOrders = await _userService.Count(u => !u.Orders.Any()),
        ClientsWithOneOrder = await _userService.Count(u => u.Orders.Count == 1),
        OldClients = await _userService.Count(u => u.Orders.All(o => o.ValidateAt < monthAgo)),
        RegularClients = await _userService.Count(u => u.Orders.Any(o => o.ValidateAt > monthAgo))
      };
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

    public List<EfficientElementDto> MostEfficientCategoriesKpiData()
    {
      return _categoryService.MostEfficient(5);
    }

    public async Task<Dictionary<string, int>> TrendKpiData()
    {
      var orders = await _orderService.GetAllAsync(i => i.IsValid
          && i.ValidateAt != null
          && i.ValidateAt < DateTime.UtcNow.AddDays(-7)
          );

      var trend = new Dictionary<string, int>();
      for (int i = 0; i < 7; i++)
      {
        var downDate = DateTime.UtcNow.AddDays(-i - 1);
        var upDate = DateTime.UtcNow.AddDays(-i);
        var count = await _orderService.Count(o => o.ValidateAt < upDate && o.ValidateAt > downDate);
        trend.Add($"day{i}", count);
      }
      return trend;
    }
  }
}
