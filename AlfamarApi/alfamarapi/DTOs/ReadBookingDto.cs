namespace EventBookingApi.DTOs
{
    public class ReadBookingDto
    {
        public int Id { get; set; }
        public int TourId { get; set; }

        public int CustomerId { get; set; }

        public int NumberOfTickets { get; set; }
        public DateTimeOffset CreatedAt { get; set; }
    }
}
