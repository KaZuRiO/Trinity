using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using backend.Infrastructure.Database;
using Microsoft.EntityFrameworkCore;
using backend.Infrastructure.Repository;
using backend.Domain.Models;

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

      services.AddScoped<BrandRepository, BrandRepository>();
      return services;
    }
  }
}
