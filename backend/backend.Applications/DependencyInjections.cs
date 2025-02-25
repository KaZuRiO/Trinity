using backend.Applications.Base;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using backend.Domain.Base;
using backend.Applications.Service;

namespace backend.Applications
{
  public static class DependencyInjections
  {
    public static IServiceCollection AddApplications(this IServiceCollection services, IConfiguration configuration)
    {
      services.AddScoped<IBrandService, BrandService>();
      services.AddScoped<IReportsService, ReportsService>();
      return services;
    }
  }
}
