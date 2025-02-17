using Microsoft.EntityFrameworkCore;

namespace backend.Infrastructure.Database
{
  public class CoreDbContext : DbContext
  {

    public CoreDbContext(DbContextOptions<CoreDbContext> options) : base(options)
    { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
    }
  }
}
