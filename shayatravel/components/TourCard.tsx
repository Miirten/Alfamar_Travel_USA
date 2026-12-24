'use client'

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Tour } from "@/models/tour";
import AddToCartForm from "@/components/AddToCartForm";

export default function TourCard({ tour }: { tour: Tour}) {
    const [hovered, setHovered ] = useState(false);
    const [open, setOpen] = useState(false);
    const cardRef = useRef<HTMLElement>(null);

    const showSummary = hovered || open;

    useEffect(() => {
        if (!open) return;

        const timer = setTimeout(() => {
            cardRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }, 100);

        return () => clearTimeout(timer);
    }, [open]);


    return (
        <article
        ref={cardRef}
        className={`tour-card ${open ? "open" : ""}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        >
            <div className="tour-image">
                <Image
                src={tour.imageUrl}
                alt={tour.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                style={{ objectFit: "cover"}}
                />
            </div>

            <button
            className="tour-header"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            >
                <h2 className="text-xl font-bold text-gray-900">{tour.name}</h2>
                <span className="text-sm text-gray-500">{tour.location}</span>
            </button>

            {showSummary && <p className="tour-summary mt-3 text-gray-600">{tour.summary}</p>}

                        {open && (
                <div className="tour-details">
                    <p>{tour.description}</p>
                    <p>
                        {tour.durationDays} days · ${tour.price}
                    </p>
                    <ul>
                        {tour.highlights.map((h) => (
                            <li key={h}>{h}</li>
                        ))}
                    </ul>
                    <ol>
                        {tour.itinerary.map((d) => (
                            <li key={d.day}>
                                <strong>Day {d.day}: {d.title}</strong> - {d.details}
                            </li>
                        ))}
                    </ol>

                    <AddToCartForm tourId={tour.id} />
                </div>
            )}
        </article>
    );
}
