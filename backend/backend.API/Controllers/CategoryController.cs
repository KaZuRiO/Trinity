using backend.Applications.Service;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using backend.API.Attributes;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class CategoriesController(ICategoryService categoryService) : ControllerBase
    {
        private readonly ICategoryService _categoryService = categoryService;

        [HttpGet]
        [Authorize]
        [RequiredAccess(1)]
        public async Task<IActionResult> Get()
        {
            var categories = await _categoryService.GetAllAsync();
            return Ok(categories);
        }

        [HttpGet("{id}")]
        [Authorize]
        [RequiredAccess(1)]
        public async Task<IActionResult> Get(int id)
        {
            var category = await _categoryService.GetById(id);
            if (category == null)
            {
                return NotFound();
            }
            return Ok(category);
        }

        [HttpPost]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Post([FromBody] CategoryDto categoryDto)
        {
            var category = new Category
            {
                Libelle = categoryDto.Libelle
            };
            await _categoryService.AddAsync(category);
            return CreatedAtAction(nameof(Get), new { id = category.Id }, category);
        }

        [HttpPut("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Put(int id, [FromBody] CategoryDto categoryDto)
        {
            var categoryToModify = await _categoryService.GetById(id);
            if (categoryToModify == null)
            {
                return NotFound();
            }
            categoryToModify.Libelle = categoryDto.Libelle;
            await _categoryService.UpdateAsync(categoryToModify);
            return Ok(categoryToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        [RequiredAccess(2)]
        public async Task<IActionResult> Delete(int id)
        {
            await _categoryService.DeleteAsync(id);
            return Ok();
        }
    }
}