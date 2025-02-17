using backend.Applications.Base;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using backend.Domain.Base;

namespace backend.Applications
{
    public static class DependencyInjections
    {
        public static IServiceCollection AddApplications(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddScoped<IBaseService<BaseEntity>, IBaseService<BaseEntity>>();
            return services;
        }
    }
}