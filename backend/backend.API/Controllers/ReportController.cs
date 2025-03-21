using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.API.Attributes;
using backend.Applications.Service;

namespace backend.API.Controllers
{
  [ApiController]
  [Route("[controller]")]
  public class ReportsController(IReportsService reportsServices) : ControllerBase
  {
    private readonly IReportsService _reportsService = reportsServices;

    [HttpGet]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Index([FromQuery] string kpi)
    {
      switch (kpi)
      {
        case "client_type":
          return await ClientTypeKpi();
        case "most_efficient_categories":
          return await MostEfficientCategoriesKpi();
        case "most_efficient_products":
          return await MostEfficientProductsKpi();
        case "worst_efficient_products":
          return await WorstEfficientProductsKpi();
        case "trend":
          return await TrendKpi();
        default:
          return BadRequest("Unknow KPI");

      }
    }

    private async Task<IActionResult> ClientTypeKpi()
    {
      try
      {
        var data = await _reportsService.ClientTypeKpiData();
        return Ok(data);
      }
      catch (Exception ex)
      {
        return BadRequest($"Client type kpi : {ex.Message}");
      }
    }

    private async Task<IActionResult> MostEfficientCategoriesKpi()
    {
      try
      {
        var data = _reportsService.MostEfficientCategoriesKpiData();
        return Ok(data);
      }
      catch (Exception ex)
      {
        return BadRequest($"Most efficient categories kpi : {ex.Message}");
      }
    }
    private async Task<IActionResult> MostEfficientProductsKpi()
    {
      try
      {
        var data = _reportsService.MostEfficientProductsKpiData();
        return Ok(data);
      }
      catch (Exception ex)
      {
        return BadRequest($"Most efficient products kpi : {ex.Message}");
      }
    }

    private async Task<IActionResult> WorstEfficientProductsKpi()
    {
      try
      {
        var data = _reportsService.WorstEfficientProductsKpiData();
        return Ok(data);
      }
      catch (Exception ex)
      {
        return BadRequest($"Worst efficient products kpi : {ex.Message}");
      }
    }

    private async Task<IActionResult> TrendKpi()
    {
      try
      {
        var data = await _reportsService.TrendKpiData();
        return Ok(data);
      }
      catch (Exception ex)
      {
        return BadRequest($"Trend kpi : {ex.Message}");
      }
    }
  }
}
