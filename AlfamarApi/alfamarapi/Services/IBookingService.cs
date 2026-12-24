using EventBookingApi.Models;

namespace EventBookingApi.Services;

public interface IBookingService
{
    IReadOnlyList<Booking> GetAll();
    Booking? GetById(int id);
    IReadOnlyList<Booking> GetByCustomerId(int customerId);
    IReadOnlyList<Booking> GetByTourId(int tourId);
    Booking Add(Booking newBooking);
    bool Update(int id, Booking updatedBooking);
    bool Delete(int id);
}
