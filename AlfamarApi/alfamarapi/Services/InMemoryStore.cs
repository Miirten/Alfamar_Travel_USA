using EventBookingApi.Models;

namespace EventBookingApi.Services;

public class InMemoryStore
{
    public object SyncRoot { get; } = new();

    public List<Tour> Tours { get; } = new();
    public List<Customer> Customers { get; } = new();
    public List<Booking> Bookings { get; } = new();

    public int NextTourId { get; set; } = 1;
    public int NextCustomerId { get; set; } = 1;
    public int NextBookingId { get; set; } = 1;
}
