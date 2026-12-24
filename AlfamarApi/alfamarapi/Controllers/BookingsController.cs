using AutoMapper;
using EventBookingApi.DTOs;
using EventBookingApi.Models;
using EventBookingApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace EventBookingApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingsController : ControllerBase
{
    private readonly IBookingService _bookingService;
    private readonly IMapper _mapper;

    public BookingsController(IBookingService bookingService, IMapper mapper)
    {
        _bookingService = bookingService;
        _mapper = mapper;
    }

    /// <summary>
    /// Gets all bookings
    /// </summary>
    /// <returns>List of all bookings</returns>
    [HttpGet]
    public ActionResult<IEnumerable<ReadBookingDto>> GetAll()
    {
        var bookings = _bookingService.GetAll();

        return Ok(_mapper.Map<IEnumerable<ReadBookingDto>>(bookings));
    }

    /// <summary>
    /// Gets booking by ID
    /// </summary>
    /// <param name="id"></param>
    /// <returns>Returns booking by ID</returns>
    [HttpGet("{id:int}")]
    public ActionResult<ReadBookingDto> GetById(int id)
    {
        var booking = _bookingService.GetById(id);

        if (booking is null)
            return NotFound(new { message = "Booking not found." });

        return Ok(_mapper.Map<ReadBookingDto>(booking));
    }

    /// <summary>
    /// Gets all bookings for a customer
    /// </summary>
    /// <param name="customerId"></param>
    /// <returns>Customer ID</returns>
    [HttpGet("customer/{customerId:int}")]
    public ActionResult<IEnumerable<ReadBookingDto>> GetByCustomerId(int customerId)
    {
        var bookings = _bookingService.GetByCustomerId(customerId);

        return Ok(_mapper.Map<IEnumerable<ReadBookingDto>>(bookings));
    }

    /// <summary>
    /// Gets all bookings for a tour
    /// </summary>
    /// <param name="tourId"></param>
    /// <returns>Tour ID</returns>
    [HttpGet("tour/{tourId:int}")]
    public ActionResult<IEnumerable<ReadBookingDto>> GetByTourId(int tourId)
    {
        var bookings = _bookingService.GetByTourId(tourId);

        return Ok(_mapper.Map<IEnumerable<ReadBookingDto>>(bookings));
    }

    /// <summary>
    /// Creates a new booking
    /// </summary>
    /// <param name="dto"></param>
    /// <returns>New booking</returns>
    [HttpPost]
    public ActionResult<ReadBookingDto> Create(CreateBookingDto dto)
    {
        var booking = _mapper.Map<Booking>(dto);
        var createdBooking = _bookingService.Add(booking);
        var result = _mapper.Map<ReadBookingDto>(createdBooking);

        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    /// <summary>
    /// Updates a booking by ID
    /// </summary>
    /// <param name="id"></param>
    /// <param name="dto"></param>
    /// <returns>Updated booking</returns>
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, UpdateBookingDto dto)
    {
        var booking = _mapper.Map<Booking>(dto);
        var updated = _bookingService.Update(id, booking);

        if (!updated)
            return NotFound(new { message = "Booking not found." });

        return NoContent();
    }

    /// <summary>
    /// Deletes booking by ID
    /// </summary>
    /// <param name="id"></param>
    /// <returns>Booking deleted</returns>
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var deleted = _bookingService.Delete(id);

        if (!deleted)
            return NotFound(new { message = "Booking not found." });

        return NoContent();
    }
}
