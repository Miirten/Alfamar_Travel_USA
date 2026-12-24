export interface Tour{
    id: string;
    slug: string;
    name: string;
    summary: string;
    description: string;
    price: number;
    durationDays: number;
    location: string;
    imageUrl: string;
    highlights: string[];
    itinerary: { day: number; title: string; details: string }[];
}