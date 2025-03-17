using Microsoft.EntityFrameworkCore;
using backend.Domain.Models;

namespace backend.Infrastructure.Database
{
  public class CoreDbContext : DbContext
  {

    public CoreDbContext(DbContextOptions<CoreDbContext> options) : base(options)
    { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
      modelBuilder.Entity<Brand>().Navigation(b => b.Products).AutoInclude();
      modelBuilder.Entity<Category>().Navigation(c => c.Products).AutoInclude();
    }

    public DbSet<Brand> Brands => Set<Brand>();
    public DbSet<Category> Categories => Set<Category>();
    public DbSet<Invoice> Invoices => Set<Invoice>();
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<Product> Products => Set<Product>();
    public DbSet<Role> Roles => Set<Role>();
    public DbSet<User> Users => Set<User>();

  }
}
