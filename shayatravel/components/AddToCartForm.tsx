import { addToCart } from "@/app/cart/actions";

export default function AddToCartForm({ tourId }: { tourId: string }) {
  return (
    <form action={addToCart} className="mt-6 flex flex-wrap items-center gap-4">
      <input type="hidden" name="tourId" value={tourId} />
      <label className="text-sm text-gray-700">
        Tickets{" "}
        <input
          name="tickets"
          type="number"
          min={1}
          max={20}
          defaultValue={1}
          className="ml-2 w-20 rounded border p-2"
        />
      </label>
      <button
        type="submit"
        className="rounded-full bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
      >
        Add to cart
      </button>
    </form>
  );
}