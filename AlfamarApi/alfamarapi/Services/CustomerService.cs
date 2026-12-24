using EventBookingApi.Models;

namespace EventBookingApi.Services;

public class CustomerService : ICustomerService
{
    private readonly InMemoryStore _store;

    public CustomerService(InMemoryStore store)
    {
        _store = store;
    }

    public IReadOnlyList<Customer> GetAll()
    {
        lock (_store.SyncRoot)
        {
            return _store.Customers.ToList();
        }
    }

    public Customer? GetById(int id)
    {
        lock (_store.SyncRoot)
        {
            return _store.Customers.FirstOrDefault(c => c.Id == id);
        }
    }

    public Customer Add(Customer newCustomer)
    {
        lock (_store.SyncRoot)
        {
            if (EmailExists(newCustomer.Email, null))
                throw new InvalidOperationException("A customer with this email already exists.");

            newCustomer.Id = _store.NextCustomerId++;
            _store.Customers.Add(newCustomer);

            return newCustomer;
        }
    }

    // CustomerService
    public Customer? GetByEmail(string email)
    {
        lock (_store.SyncRoot)
        {
            return _store.Customers.FirstOrDefault(c =>
                string.Equals(c.Email, email, StringComparison.OrdinalIgnoreCase)
            );
        }
    }

    public bool Update(int id, Customer updatedCustomer)
    {
        lock (_store.SyncRoot)
        {
            var existing = _store.Customers.FirstOrDefault(c => c.Id == id);

            if (existing is null)
                return false;

            if (EmailExists(updatedCustomer.Email, id))
                throw new InvalidOperationException("A customer with this email already exists.");

            existing.Name = updatedCustomer.Name;
            existing.Email = updatedCustomer.Email;

            return true;
        }
    }

    public bool Delete(int id)
    {
        lock (_store.SyncRoot)
        {
            var existing = _store.Customers.FirstOrDefault(c => c.Id == id);

            if (existing is null)
                return false;

            if (_store.Bookings.Any(b => b.CustomerId == id))
                throw new InvalidOperationException(
                    "Delete this customer's bookings before deleting the customer."
                );

            return _store.Customers.Remove(existing);
        }
    }

    private bool EmailExists(string email, int? excludeId)
    {
        return _store.Customers.Any(c =>
            c.Id != excludeId && string.Equals(c.Email, email, StringComparison.OrdinalIgnoreCase)
        );
    }
}
