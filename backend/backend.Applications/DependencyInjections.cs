using backend.Applications.Base;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using backend.Domain.Base;
using backend.Applications.Service;
using backend.Services;
using backend.Applications.Configurations;

namespace backend.Applications
{
  public static class DependencyInjections
  {
    public static IServiceCollection AddApplications(this IServiceCollection services, IConfiguration configuration)
    {
      services.AddScoped<IBrandService, BrandService>();
      services.AddScoped<ICategoryService, CategoryService>();
      services.AddScoped<IInvoiceService, InvoiceService>();
      services.AddScoped<IOrderService, OrderService>();
      services.AddScoped<IProductService, ProductService>();
      services.AddScoped<IUserService, UserService>();
      services.AddScoped<IRoleService, RoleService>();
      services.AddScoped<IAuthService, AuthService>();
      services.AddScoped<IReportsService, ReportsService>();
      services.AddScoped<IOpenFood, OpenFood>();
      services.AddAuthConfig(configuration);
      return services;

    }
  }
}
