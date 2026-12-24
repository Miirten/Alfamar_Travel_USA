using System.ComponentModel.DataAnnotations;

namespace EventBookingApi.DTOs;

public class CreateBookingDto
{
    [Range(1, int.MaxValue, ErrorMessage = "Tour ID must be greater than zero.")]
    public int TourId { get; set; }

    [Range(1, int.MaxValue, ErrorMessage = "Customer ID must be greater than zero.")]
    public int CustomerId { get; set; }

    [Range(1, 20, ErrorMessage = "You can book between 1 and 20 tickets.")]
    public int NumberOfTickets { get; set; }
}
