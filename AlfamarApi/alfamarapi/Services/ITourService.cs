using EventBookingApi.Models;

namespace EventBookingApi.Services;

public interface ITourService
{
    IReadOnlyList<Tour> GetAll();
    Tour? GetById(int id);
    Tour? GetBySlug(string slug);
    Tour Add(Tour newTour);
    bool Update(int id, Tour updatedTour);
    bool Delete(int id);
}
