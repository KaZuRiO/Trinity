using backend.Attributes;
using backend.Configuration;
using backend.Dtos;
using backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace backend.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BrandsController(AppDbContext context) : ControllerBase
    {
        private readonly AppDbContext _context = context;

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var brands = _context.Brands
                .Include(b => b.Products)
                .ToList();
            return Ok(brands);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var brand = _context.Brands
                .Include(b => b.Products)
                .FirstOrDefault(b => b.Id == id); 
            if (brand == null)
            {
                return NotFound();
            }
            return Ok(brand);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Post([FromBody] BrandDto brandDto)
        {
            var brand = new Brand
            {
                Libelle = brandDto.Libelle
            };
            _context.Brands.Add(brand);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = brand.Id }, brand);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Put(int id, [FromBody] BrandDto brand)
        {
            var brandToModify = _context.Brands.Find(id);
            if (brandToModify == null)
            {
                return BadRequest();
            }
            brandToModify.Libelle = brand.Libelle;
            _context.Brands.Update(brandToModify);
            _context.SaveChanges();
            return Ok(brandToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Delete(int id)
        {
            var brand = _context.Brands.Find(id);
            if (brand == null)
            {
                return NotFound();
            }
            _context.Brands.Remove(brand);
            _context.SaveChanges();
            return NoContent();
        }
    }
}
