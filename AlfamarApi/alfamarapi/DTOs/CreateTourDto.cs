using System.ComponentModel.DataAnnotations;

namespace EventBookingApi.DTOs
{
    public class CreateTourDto
    {
        [Required(ErrorMessage = "Tour name is required.")]
        [StringLength(100)]
        public string Name { get; set; } = "";

        [Required(ErrorMessage = "Slug is required.")]
        [StringLength(100)]
        [RegularExpression(
            "^[a-z0-9]+(?:-[a-z0-9]+)*$",
            ErrorMessage = "Slug must use lowercase letters, numbers and hyphens only."
        )]
        public string Slug { get; set; } = "";

        [Required(ErrorMessage = "Summary is required.")]
        [StringLength(300)]
        public string Summary { get; set; } = "";

        [Required(ErrorMessage = "Description is required.")]
        public string Description { get; set; } = "";

        [Required(ErrorMessage = "Location is required.")]
        public string Location { get; set; } = "";

        [Range(0.01, 1000000, ErrorMessage = "Price must be greater than zero.")]
        public decimal Price { get; set; }

        [Range(1, 365, ErrorMessage = "Duration must be between 1 and 365 days.")]
        public int DurationDays { get; set; }

        public string ImageUrl { get; set; } = "";

        public List<string> Highlights { get; set; } = new();

        public List<ItineraryItemDto> Itinerary { get; set; } = new();
    }
}
