Please take a look and tell me what you think. 

Here is the Docker build code:
docker rm -f eventbookingapi
docker build -t eventbookingapi:local .
docker run -d \
  --name eventbookingapi \
  -p 127.0.0.1:8080:8080 \
  -e ASPNETCORE_ENVIRONMENT=Development \
  -e ApiKeySettings__ApiKey='alfamar-local-key' \
  eventbookingapi:local


For swagger, use this to create a tour:
{
  "name": "Utah",
  "slug": "utah",
  "summary": "A tour of Utah",
  "description": "A tour of Utah",
  "location": "Utah",
  "price": 5000,
  "durationDays": 9,
  "imageUrl": "/images/coast.jpeg",
  "highlights": [
    "Desert",
"Mountains",
"Mormons"
  ],
  "itinerary": [
    {
      "day": 1,
      "title": "Arrival",
      "details": "Arrive at SLC and check into hotel"
    },
{
      "day": 2,
      "title": "Salt Lake City",
      "details": "Explore Salt Lake, including the Capital building and Temple Square"
    },
{
      "day": 3,
      "title": "Free day",
      "details": "Free day for the city to go shopping, eat out, etc. Uber coupons are provided."
    }
  ]
}
}
