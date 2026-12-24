using AutoMapper;
using EventBookingApi.DTOs;
using EventBookingApi.Models;
using EventBookingApi.Services;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;

namespace EventBookingApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomersController : ControllerBase
{
    private readonly ICustomerService _customerService;
    private readonly IMapper _mapper;
    private readonly IPasswordHasher<Customer> _hasher;

    public CustomersController(
        ICustomerService customerService,
        IMapper mapper,
        IPasswordHasher<Customer> hasher
    )
    {
        _customerService = customerService;
        _mapper = mapper;
        _hasher = hasher;
    }

    /// <summary>
    /// Gets all customers
    /// </summary>
    /// <returns>List of customers</returns>
    [HttpGet]
    public ActionResult<IEnumerable<ReadCustomerDto>> GetAll()
    {
        var customers = _customerService.GetAll();

        return Ok(_mapper.Map<IEnumerable<ReadCustomerDto>>(customers));
    }

    /// <summary>
    /// Gets customer by ID
    /// </summary>
    /// <param name="id"></param>
    /// <returns>Matching ID</returns>
    [HttpGet("{id:int}")]
    public ActionResult<ReadCustomerDto> GetById(int id)
    {
        var customer = _customerService.GetById(id);

        if (customer is null)
            return NotFound(new { message = "Customer not found." });

        return Ok(_mapper.Map<ReadCustomerDto>(customer));
    }

    /// <summary>
    /// Creates a new customer
    /// </summary>
    /// <param name="dto"></param>
    /// <returns>Created customer</returns>
    [HttpPost]
    public ActionResult<ReadCustomerDto> Create(CreateCustomerDto dto)
    {
        var customer = _mapper.Map<Customer>(dto);
        customer.PasswordHash = _hasher.HashPassword(customer, dto.Password);

        var createdCustomer = _customerService.Add(customer);
        var result = _mapper.Map<ReadCustomerDto>(createdCustomer);

        return CreatedAtAction(nameof(GetById), new { id = result.Id }, result);
    }

    /// <summary>
    /// Logs a customer in with email and password
    /// </summary>
    /// <param name="dto"></param>
    /// <returns>The matching customer</returns>
    [HttpPost("login")]
    public ActionResult<ReadCustomerDto> Login(LoginDto dto)
    {
        var customer = _customerService.GetByEmail(dto.Email);

        if (
            customer is null
            || _hasher.VerifyHashedPassword(customer, customer.PasswordHash, dto.Password)
                == PasswordVerificationResult.Failed
        )
            return Unauthorized(new { message = "Incorrect email or password." });

        return Ok(_mapper.Map<ReadCustomerDto>(customer));
    }

    /// <summary>
    /// Updates a customer by ID
    /// </summary>
    /// <param name="id"></param>
    /// <param name="dto"></param>
    /// <returns>Updated customer</returns>
    [HttpPut("{id:int}")]
    public IActionResult Update(int id, UpdateCustomerDto dto)
    {
        var customer = _mapper.Map<Customer>(dto);
        var updated = _customerService.Update(id, customer);

        if (!updated)
            return NotFound(new { message = "Customer not found." });

        return NoContent();
    }

    /// <summary>
    /// Deletes a customer by ID
    /// </summary>
    /// <param name="id"></param>
    /// <returns>Customer deleted</returns>
    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id)
    {
        var deleted = _customerService.Delete(id);

        if (!deleted)
            return NotFound(new { message = "Customer not found." });

        return NoContent();
    }
}
