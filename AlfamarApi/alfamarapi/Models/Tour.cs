public class Tour
{
    public int Id { get; set; }
    public string Slug { get; set; } = "";
    public string Name { get; set; } = "";
    public string Summary { get; set; } = "";
    public string Description { get; set; } = "";
    public decimal Price { get; set; }
    public int DurationDays { get; set; }
    public string Location { get; set; } = "";
    public string ImageUrl { get; set; } = "";
    public List<string> Highlights { get; set; } = new();
    public List<ItineraryItem> Itinerary { get; set; } = new();
}

public class ItineraryItem
{
    public int Day { get; set; }
    public string Title { get; set; } = "";
    public string Details { get; set; } = "";
}
