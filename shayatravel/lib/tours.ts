import "server-only";
import { travelApi } from "@/lib/travel-api";
import type { Tour } from "@/models/tour";

type TourDto = Omit<Tour, "id"> & { id: number };

const fromApi = (dto: TourDto): Tour => ({ ...dto, id: String(dto.id) });

export async function getTours(): Promise<Tour[]> {
  const dtos: TourDto[] = await travelApi("/api/tours");
  return dtos.map(fromApi);
}

export async function getTourBySlug(slug: string): Promise<Tour | null> {
  try {
    const dto: TourDto = await travelApi(`/api/tours/slug/${encodeURIComponent(slug)}`);
    return fromApi(dto);
  } catch {
    return null;
  }
}