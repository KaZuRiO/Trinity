using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using backend.Infrastructure.Database;
using Microsoft.EntityFrameworkCore;
using backend.Infrastructure.Repository;

namespace backend.Infrastructure
{
  public static class DependencyInjection
  {
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
      services.AddDbContext<CoreDbContext>(options =>
          options.UseNpgsql(
            config.GetConnectionString("DefaultConnection"))
          );

      services.AddScoped<IBrandRepository, BrandRepository>();
      services.AddScoped<ICategoryRepository, CategoryRepository>();
      services.AddScoped<IInvoiceRepository, InvoiceRepository>();
      services.AddScoped<IOrderRepository, OrderRepository>();
      services.AddScoped<IProductRepository, ProductRepository>();
      services.AddScoped<IUserRepository, UserRepository>();
      services.AddScoped<IRoleRepository, RoleRepository>();
      return services;
    }

    public static async Task MigrateAsync(this IServiceProvider services)
    {
      using (var scope = services.CreateScope())
      {
        var service = scope.ServiceProvider.GetRequiredService<CoreDbContext>();
        await service.Database.MigrateAsync();
      }
    }
  }
}
