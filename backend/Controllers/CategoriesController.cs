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
    public class CategoriesController : ControllerBase
    {
        private readonly AppDbContext _context;
        public CategoriesController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get()
        {
            var categories = _context.Categories
                .Include(c => c.Products)
                .ToList();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public IActionResult Get(int id)
        {
            var category = _context.Categories
                .Include(c => c.Products)
                .FirstOrDefault(c => c.Id == id);
            if (category == null)
            {
                return NotFound();
            }
            return Ok(category);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Post([FromBody] CategoryDto categoryDto)
        {
            var category = new Category
            {
                Libelle = categoryDto.Libelle
            };
            _context.Categories.Add(category);
            _context.SaveChanges();
            return CreatedAtAction(nameof(Get), new { id = category.Id }, category);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Put(int id, [FromBody] CategoryDto category)
        {
            var categoryToModify = _context.Categories.Find(id);
            if (categoryToModify == null)
            {
                return BadRequest();
            }
            categoryToModify.Libelle = category.Libelle;
            _context.Categories.Update(categoryToModify);
            _context.SaveChanges();
            return Ok(categoryToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public IActionResult Delete(int id)
        {
            var category = _context.Categories.Find(id);
            if (category == null)
            {
                return NotFound();
            }
            _context.Categories.Remove(category);
            _context.SaveChanges();
            return NoContent();
        }

    }
}
