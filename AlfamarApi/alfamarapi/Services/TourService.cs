using EventBookingApi.Models;

namespace EventBookingApi.Services;

public class TourService : ITourService
{
    private readonly InMemoryStore _store;

    public TourService(InMemoryStore store)
    {
        _store = store;
    }

    public IReadOnlyList<Tour> GetAll()
    {
        lock (_store.SyncRoot)
        {
            return _store.Tours.ToList();
        }
    }

    public Tour? GetById(int id)
    {
        lock (_store.SyncRoot)
        {
            return _store.Tours.FirstOrDefault(t => t.Id == id);
        }
    }

    public Tour? GetBySlug(string slug)
    {
        lock (_store.SyncRoot)
        {
            return _store.Tours.FirstOrDefault(t =>
                string.Equals(t.Slug, slug, StringComparison.OrdinalIgnoreCase)
            );
        }
    }

    public Tour Add(Tour newTour)
    {
        lock (_store.SyncRoot)
        {
            if (SlugExists(newTour.Slug, null))
                throw new InvalidOperationException("A tour with this slug already exists.");

            newTour.Id = _store.NextTourId++;
            _store.Tours.Add(newTour);

            return newTour;
        }
    }

    public bool Update(int id, Tour updatedTour)
    {
        lock (_store.SyncRoot)
        {
            var existing = _store.Tours.FirstOrDefault(t => t.Id == id);

            if (existing is null)
                return false;

            if (SlugExists(updatedTour.Slug, id))
                throw new InvalidOperationException("A tour with this slug already exists.");

            existing.Name = updatedTour.Name;
            existing.Slug = updatedTour.Slug;
            existing.Summary = updatedTour.Summary;
            existing.Description = updatedTour.Description;
            existing.Location = updatedTour.Location;
            existing.Price = updatedTour.Price;
            existing.DurationDays = updatedTour.DurationDays;
            existing.ImageUrl = updatedTour.ImageUrl;
            existing.Highlights = updatedTour.Highlights.ToList();
            existing.Itinerary = updatedTour.Itinerary.ToList();

            return true;
        }
    }

    public bool Delete(int id)
    {
        lock (_store.SyncRoot)
        {
            var existing = _store.Tours.FirstOrDefault(t => t.Id == id);

            if (existing is null)
                return false;

            if (_store.Bookings.Any(b => b.TourId == id))
                throw new InvalidOperationException(
                    "Delete this tour's bookings before deleting the tour."
                );

            return _store.Tours.Remove(existing);
        }
    }

    private bool SlugExists(string slug, int? excludeId)
    {
        return _store.Tours.Any(t =>
            t.Id != excludeId && string.Equals(t.Slug, slug, StringComparison.OrdinalIgnoreCase)
        );
    }
}
