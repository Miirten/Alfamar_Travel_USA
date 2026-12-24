using System.ComponentModel.DataAnnotations;

namespace EventBookingApi.DTOs
{
    public class ItineraryItemDto
    {
        [Range(1, 365)]
        public int Day { get; set; }

        [Required]
        public string Title { get; set; } = "";

        public string Details { get; set; } = "";
    }
}
