using AutoMapper;
using EventBookingApi.DTOs;
using EventBookingApi.Models;
using EventBookingApi.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.OutputCaching;

namespace EventBookingApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ToursController : ControllerBase
{
    private readonly ITourService _tourService;
    private readonly IMapper _mapper;

    public ToursController(ITourService tourService, IMapper mapper)
    {
        _tourService = tourService;
        _mapper = mapper;
    }

    /// <summary>
    /// Gets all tours
    /// </summary>
    /// <returns>List of tours</returns>
    [HttpGet]
    [OutputCache(PolicyName = "ToursCache")]
    public ActionResult<IEnumerable<ReadTourDto>> GetAll()
    {
        var tours = _tourService.GetAll();

        return Ok(_mapper.Map<IEnumerable<ReadTourDto>>(tours));
    }

    /// <summary>
    /// Gets an tour by ID
    /// </summary>
    /// <param name="id">The ID of the tour to retrieve</param>
    /// <returns>Matching ID</returns>
    [HttpGet("{id:int}")]
    public ActionResult<ReadTourDto> GetById(int id)
    {
        var tourEntity = _tourService.GetById(id);

        if (tourEntity is null)
            return NotFound(new { message = "Tour not found." });

        return Ok(_mapper.Map<ReadTourDto>(tourEntity));
    }

    /// <summary>
    /// Gets a tour by its slug
    /// </summary>
    /// <param name="slug">The URL slug of the tour</param>
    /// <returns>Matching tour</returns>
    [HttpGet("slug/{slug}")]
    public ActionResult<ReadTourDto> GetBySlug(string slug)
    {
        var tourEntity = _tourService.GetBySlug(slug);

        if (tourEntity is null)
            return NotFound(new { message = "Tour not found." });

        return Ok(_mapper.Map<ReadTourDto>(tourEntity));
    }

    /// <summary>
    /// Creates an tour
    /// </summary>
    /// <param name="dto"></param>
    /// <returns>The created tour</returns>
    [HttpPost]
    public ActionResult<ReadTourDto> Create(CreateTourDto dto)
    {
        var tourEntity = _mapper.Map<Tour>(dto);
        var createdTour = _tourService.Add(tourEntity);
        var result = _mapper.Map<ReadTourDto>(createdTour);

        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    /// <summary>
    /// Updates an tour
    /// </summary>
    /// <param name="id"></param>
    /// <param name="dto"></param>
    /// <returns>Updated tour</returns>
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, UpdateTourDto dto)
    {
        var tourEntity = _mapper.Map<Tour>(dto);
        var updated = _tourService.Update(id, tourEntity);

        if (!updated)
            return NotFound(new { message = "Tour not found." });

        return NoContent();
    }

    /// <summary>
    /// Deletes an tour
    /// </summary>
    /// <param name="id"></param>
    /// <returns>tour deleted</returns>
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var deleted = _tourService.Delete(id);

        if (!deleted)
            return NotFound(new { message = "Tour not found." });

        return NoContent();
    }
}
