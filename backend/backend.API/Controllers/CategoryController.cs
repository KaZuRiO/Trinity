using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CategoriesController(ICategoryService categoryService) : ControllerBase
    {
        private readonly ICategoryService _categoryService = categoryService;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var categories = await _categoryService.GetAllAsync();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] CategoryService categoryService)
        {
            var category = await categoryService.GetById(id);
            if (category == null)
            {
                return NotFound();
            }
            return Ok(category);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] CategoryDto categoryDto, [FromServices] CategoryService categoryService)
        {
            var category = new Category
            {
                Libelle = categoryDto.Libelle
            };
            await categoryService.AddAsync(category);
            return CreatedAtAction(nameof(Get), new { id = category.Id }, category);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(int id, [FromBody] CategoryDto categoryDto, [FromServices] CategoryService categoryService)
        {
            var categoryToModify = await categoryService.GetById(id);
            if (categoryToModify == null)
            {
                return NotFound();
            }
            categoryToModify.Libelle = categoryDto.Libelle;
            await categoryService.UpdateAsync(categoryToModify);
            return Ok(categoryToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] CategoryService categoryService)
        {
            await categoryService.DeleteAsync(id);
            return Ok();
        }
    }
}