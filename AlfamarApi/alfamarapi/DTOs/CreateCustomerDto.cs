using System.ComponentModel.DataAnnotations;

namespace EventBookingApi.DTOs
{
    public class CreateCustomerDto
    {
        [Required(ErrorMessage = "Customer name is required.")]
        [StringLength(100)]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Email is required.")]
        [EmailAddress(ErrorMessage = "Enter a valid email address.")]
        public string Email { get; set; } = "";

        [Required]
        [MinLength(8, ErrorMessage = "Password must be at least 8 characters.")]
        public string Password { get; set; } = string.Empty;
    }
}
