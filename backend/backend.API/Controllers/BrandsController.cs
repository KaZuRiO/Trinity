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
  public class BrandsController(IBrandService BrandService) : ControllerBase
  {
    private readonly IBrandService _brandService = BrandService;

    [HttpGet]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Get()
    {
      var brands = await _brandService.GetAllAsync(includeProperties: "Products");
      return Ok(brands);
    }

    [HttpGet("{id}")]
    [Authorize]
    [RequiredAccess(1)]
    public async Task<IActionResult> Get(int id)
    {
      var brand = await _brandService.GetById(id);
      if (brand == null)
      {
        return NotFound();
      }
      return Ok(brand);
    }

    [HttpPost]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Post([FromBody] BrandDto brandDto)
    {
      var brand = new Brand
      {
        Libelle = brandDto.Libelle
      };
      await _brandService.AddAsync(brand);
      return CreatedAtAction(nameof(Get), new { id = brand.Id }, brand);
    }

    [HttpPut("{id}")]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Put(int id, [FromBody] BrandDto brandDto)
    {
      var brandToModify = await _brandService.GetById(id);
      if (brandToModify == null)
      {
        return NotFound();
      }
      brandToModify.Libelle = brandDto.Libelle;
      await _brandService.UpdateAsync(id, brandToModify);
      return Ok(brandToModify);
    }

    [HttpDelete("{id}")]
    [Authorize]
    [RequiredAccess(2)]
    public async Task<IActionResult> Delete(int id)
    {
      await _brandService.DeleteAsync(id);
      return Ok();
    }
  }
}
