using EventBookingApi.Models;

namespace EventBookingApi.Services;

public interface ICustomerService
{
    IReadOnlyList<Customer> GetAll();
    Customer? GetById(int id);
    Customer? GetByEmail(string email);

    Customer Add(Customer newCustomer);
    bool Update(int id, Customer updatedCustomer);
    bool Delete(int id);
}
