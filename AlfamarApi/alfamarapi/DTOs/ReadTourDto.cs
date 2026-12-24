namespace EventBookingApi.DTOs
{
    public class ReadTourDto
    {
        public int Id { get; set; }
        public string Name { get; set; } = "";
        public string Slug { get; set; } = "";
        public string Summary { get; set; } = "";
        public string Description { get; set; } = "";

        public DateTimeOffset Date { get; set; }

        public string Location { get; set; } = "";
        public decimal Price { get; set; }
        public int DurationDays { get; set; }
        public int Capacity { get; set; }
        public string ImageUrl { get; set; } = "";

        public List<string> Highlights { get; set; } = new();
        public List<ItineraryItemDto> Itinerary { get; set; } = new();
    }
}
