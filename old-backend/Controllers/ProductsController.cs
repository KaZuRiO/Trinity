using backend.Configuration;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend.Services;
using backend.Attributes;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly OpenFood _openFoodService;
        public ProductsController(AppDbContext context, OpenFood openFoodService)
        {
            _context = context;
            _openFoodService = openFoodService;
        }

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var products = _context.Products
                .Include(p => p.Brand)
                .Include(p => p.Category);
            return Ok(products);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var product = _context.Products
                .Include(p => p.Brand)
                .Include(p => p.Category)
                .FirstOrDefault(p => p.Id == id);
            if (product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }

        [HttpGet("/code/{barcode}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> SaveProductByBarcode(string barcode)
        {
            var openFoodProduct = await _openFoodService.GetProductInfo(barcode);

            if (openFoodProduct?.Product == null)
            {
                return NotFound(new { message = $"Aucun produit trouvé pour le code-barres: {barcode}" });
            }

            var brand = _context.Brands.FirstOrDefault(b => b.Libelle == openFoodProduct.Product.Brands);
            if (brand == null)
            {
                brand = new Brand { Libelle = openFoodProduct.Product.Brands ?? "" };
                _context.Brands.Add(brand);
                await _context.SaveChangesAsync();
            }

            var category = _context.Categories.FirstOrDefault(c => c.Libelle == openFoodProduct.Product.Categories);
            if (category == null)
            {
                category = new Category { Libelle = openFoodProduct.Product.Categories ?? "" };
                _context.Categories.Add(category);
                await _context.SaveChangesAsync();
            }

            var product = new Product
            {
                Name = openFoodProduct.Product.ProductName ?? "",
                QuantityInStock = 0,
                Price = 0,
                Barcode = barcode,
                Picture = openFoodProduct.Product.ImageThumbUrl,
                Brand = brand,
                Category = category,
                NutritionalInfo = openFoodProduct.Product.NutriscoreData?.Grade ?? ""
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }

        [HttpGet("/search/{name}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> SaveProductByName(string name)
        {
            var openFoodProduct = await _openFoodService.GetByName(name);

            if (openFoodProduct?.Products == null || openFoodProduct.Products.Count == 0)
            {
                return NotFound(new { message = $"Aucun produit trouvé pour le nom: {name}" });
            }

            var firstProduct = openFoodProduct.Products[0];

            var brand = _context.Brands.FirstOrDefault(b => b.Libelle == firstProduct.Brands);
            if (brand == null)
            {
                brand = new Brand { Libelle = firstProduct.Brands ?? "" };
                _context.Brands.Add(brand);
                await _context.SaveChangesAsync();
            }

            var category = _context.Categories.FirstOrDefault(c => c.Libelle == firstProduct.Categories);
            if (category == null)
            {
                category = new Category { Libelle = firstProduct.Categories ?? "" };
                _context.Categories.Add(category);
                await _context.SaveChangesAsync();
            }

            var product = new Product
            {
                Name = firstProduct.ProductName ?? name,
                QuantityInStock = 0,
                Price = 0,
                Barcode = firstProduct.Code ?? "",
                Picture = firstProduct.ImageThumbUrl,
                Brand = brand,
                Category = category,
                NutritionalInfo = firstProduct.NutriscoreData?.Grade ?? ""
            };

            _context.Products.Add(product);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Post([FromBody] ProductDto productDto)
        {
            var brand = _context.Brands.Find(productDto.BrandId);
            if (brand == null)
            {
                return BadRequest();
            }

            var category = _context.Categories.Find(productDto.CategoryId);
            if (category == null)
            {
                return BadRequest();
            }

            var product = new Product
            {
                Name = productDto.Name,
                Price = productDto.Price,
                NutritionalInfo = productDto.NutritionalInfo,
                Picture = productDto.Picture,
                Brand = brand,
                Category = category,
                QuantityInStock = productDto.QuantityInStock,
                Barcode = productDto.Barcode
            };

            _context.Products.Add(product);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Put(int id, [FromBody] ProductDto productDto)
        {
            var existingProduct = _context.Products.Find(id);
            if (existingProduct == null)
            {
                return NotFound(); 
            }

            // Recherche de la marque
            var brand = _context.Brands.Find(productDto.BrandId);
            if (brand == null)
            {
                return BadRequest("Invalid brand ID."); 
            }

            // Recherche de la catégorie
            var category = _context.Categories.Find(productDto.CategoryId);
            if (category == null)
            {
                return BadRequest("Invalid category ID.");
            }

            // Mise à jour des propriétés du produit
            existingProduct.Name = productDto.Name;
            existingProduct.Price = productDto.Price;
            existingProduct.NutritionalInfo = productDto.NutritionalInfo;
            existingProduct.Picture = productDto.Picture;
            existingProduct.Brand = brand;
            existingProduct.Category = category;
            existingProduct.QuantityInStock = productDto.QuantityInStock;
            existingProduct.Barcode = productDto.Barcode;

            _context.SaveChanges();

            return Ok(existingProduct); 
        }


        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Delete(int id)
        {
            var product = _context.Products.Find(id);
            if (product == null)
            {
                return NotFound();
            }
            _context.Products.Remove(product);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
