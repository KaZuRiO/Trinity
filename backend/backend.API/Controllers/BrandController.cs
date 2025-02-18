using backend.Applications.Service;
using backend.Applications.Base;
using backend.Domain.Models;
using backend.Domain.Dto;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;
using System.Collections.Generic;

namespace backend.API.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BrandController(BrandService service) : ControllerBase
    {
        private readonly BrandService _brandService = service;

        [HttpGet]
        public async Task<IActionResult> Get()
        {
            var brands = await _brandService.GetAllAsync();
            return Ok(brands);
        }

        [HttpGet("{id}")]
        [Authorize]
        public async Task<IActionResult> Get(int id, [FromServices] BrandService brandService)
        {
            var brand = await brandService.GetById(id);
            if (brand == null)
            {
                return NotFound();
            }
            return Ok(brand);
        }

        [HttpPost]
        [Authorize]
        public async Task<IActionResult> Post([FromBody] BrandDto brandDto, [FromServices] BrandService brandService)
        {
            var brand = new Brand
            {
                Libelle = brandDto.Libelle
            };
            await brandService.AddAsync(brand);
            return CreatedAtAction(nameof(Get), new { id = brand.Id }, brand);
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<IActionResult> Put(int id, [FromBody] BrandDto brandDto, [FromServices] BrandService brandService)
        {
            var brandToModify = await brandService.GetById(id);
            if (brandToModify == null)
            {
                return NotFound();
            }
            brandToModify.Libelle = brandDto.Libelle;
            await brandService.UpdateAsync(brandToModify);
            return Ok(brandToModify);
        }

        [HttpDelete("{id}")]
        [Authorize]
        public async Task<IActionResult> Delete(int id, [FromServices] BrandService brandService)
        {
            await brandService.DeleteAsync(id);
            return Ok();
        }
    }
}
