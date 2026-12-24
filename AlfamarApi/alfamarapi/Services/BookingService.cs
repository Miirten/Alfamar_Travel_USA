using EventBookingApi.Models;

namespace EventBookingApi.Services;

public class BookingService : IBookingService
{
    private readonly InMemoryStore _store;

    public BookingService(InMemoryStore store)
    {
        _store = store;
    }

    public IReadOnlyList<Booking> GetAll()
    {
        lock (_store.SyncRoot)
        {
            return _store.Bookings.ToList();
        }
    }

    public Booking? GetById(int id)
    {
        lock (_store.SyncRoot)
        {
            return _store.Bookings.FirstOrDefault(b => b.Id == id);
        }
    }

    public IReadOnlyList<Booking> GetByCustomerId(int customerId) =>
        GetAll().Where(b => b.CustomerId == customerId).ToList();

    public IReadOnlyList<Booking> GetByTourId(int tourId) =>
        GetAll().Where(b => b.TourId == tourId).ToList();

    public Booking Add(Booking newBooking)
    {
        lock (_store.SyncRoot)
        {
            Validate(newBooking);

            newBooking.Id = _store.NextBookingId++;
            newBooking.CreatedAt = DateTimeOffset.UtcNow;
            _store.Bookings.Add(newBooking);

            return newBooking;
        }
    }

    public bool Update(int id, Booking updatedBooking)
    {
        lock (_store.SyncRoot)
        {
            var booking = _store.Bookings.FirstOrDefault(b => b.Id == id);

            if (booking is null)
                return false;

            Validate(updatedBooking);

            booking.TourId = updatedBooking.TourId;
            booking.CustomerId = updatedBooking.CustomerId;
            booking.NumberOfTickets = updatedBooking.NumberOfTickets;

            return true;
        }
    }

    public bool Delete(int id)
    {
        lock (_store.SyncRoot)
        {
            var booking = _store.Bookings.FirstOrDefault(b => b.Id == id);

            if (booking is null)
                return false;

            return _store.Bookings.Remove(booking);
        }
    }

    private void Validate(Booking booking)
    {
        if (!_store.Tours.Any(t => t.Id == booking.TourId))
            throw new KeyNotFoundException("Tour not found.");

        if (!_store.Customers.Any(c => c.Id == booking.CustomerId))
            throw new KeyNotFoundException("Customer not found.");

        if (booking.NumberOfTickets <= 0)
            throw new ArgumentException("Tickets must be greater than zero.");
    }
}
