using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http.HttpResults;
using backend.API.Attributes;
using backend.Services;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class ProductsController(IProductService productService, IBrandService brandService, ICategoryService categoryService, OpenFood openFood) : ControllerBase
    {
        private readonly IProductService _productService = productService;
        private readonly IBrandService _brandService = brandService;
        private readonly ICategoryService _categoryService = categoryService;
        private readonly OpenFood _openFood = openFood;

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public async Task<IActionResult> Get()
        {
            var products = await _productService.GetAllAsync();
            return Ok(products);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public async Task<IActionResult> Get(int id)
        {
            var product = await _productService.GetById(id);
            if (product == null)
            {
                return NotFound();
            }
            return Ok(product);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Post([FromBody] ProductDto productDto)
        {
            var brand = await _brandService.GetById(productDto.BrandId);
            if (brand == null)
            {
                return NotFound();
            }

            var category = await _categoryService.GetById(productDto.CategoryId);
            if (category == null)
            {
                return NotFound();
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

            await _productService.AddAsync(product);
            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Put(int id, [FromBody] ProductDto productDto)
        {
            var existingProduct = await _productService.GetById(id);
            if (existingProduct == null)
            {
                return NotFound();
            }

            var brand = await _brandService.GetById(productDto.BrandId);
            if (brand == null)
            {
                return NotFound();
            }

            var category = await _categoryService.GetById(productDto.CategoryId);
            if (category == null)
            {
                return NotFound();
            }

            existingProduct.Name = productDto.Name;
            existingProduct.Price = productDto.Price;
            existingProduct.NutritionalInfo = productDto.NutritionalInfo;
            existingProduct.Picture = productDto.Picture;
            existingProduct.Brand = brand;
            existingProduct.Category = category;
            existingProduct.QuantityInStock = productDto.QuantityInStock;
            existingProduct.Barcode = productDto.Barcode;

            await _productService.UpdateAsync(existingProduct);
            return Ok(existingProduct);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Delete(int id)
        {
            await _productService.DeleteAsync(id);
            return Ok();
        }


        [HttpGet("/code/{barcode}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> SaveProductByBarcode(string barcode)
        {
            var openFoodProduct = await _openFood.GetProductInfo(barcode);
            if (openFoodProduct?.Product == null)
            {
                return NotFound(new { message = $"Aucun produit trouvé pour le code-barres: {barcode}" });
            }

            var brand = await _brandService.GetBrandByLibelle(openFoodProduct.Product.Brands ?? "");
            if (brand == null)
            {
                brand = new Brand { Libelle = openFoodProduct.Product.Brands ?? "" };
                await _brandService.AddAsync(brand);
            }

            var category = await _categoryService.GetCategoryByLibelle(openFoodProduct.Product.Categories ?? "");
            if (category == null)
            {
                category = new Category { Libelle = openFoodProduct.Product.Categories ?? "" };
                await _categoryService.AddAsync(category);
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

            await _productService.AddAsync(product);
            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }

        [HttpGet("/search/{name}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> SaveProductByName(string name)
        {
            var openFoodProduct = await _openFood.GetByName(name);

            if (openFoodProduct?.Products == null)
            {
                return NotFound(new { message = $"Aucun produit trouvé pour le code-barres: {name}" });
            }

            var firstProduct = openFoodProduct.Products[0];

            var brand = await _brandService.GetBrandByLibelle(firstProduct.Brands ?? "");
            if (brand == null)
            {
                brand = new Brand { Libelle = firstProduct.Brands ?? "" };
                await _brandService.AddAsync(brand);
            }

            var category = await _categoryService.GetCategoryByLibelle(firstProduct.Categories ?? "");
            if (category == null)
            {
                category = new Category { Libelle = firstProduct.Categories ?? "" };
                await _categoryService.AddAsync(category);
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

            await _productService.AddAsync(product);
            return CreatedAtAction(nameof(Get), new { id = product.Id }, product);
        }
    }
}