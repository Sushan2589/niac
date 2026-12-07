"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  ChevronRight,
  ArrowUpRight,
  Ticket,
  Users,
  Loader2,
} from "lucide-react";
import { normalizeEvent } from "@/lib/media";
import PageHero from "../components/PageHero";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api";

function EventCard({ event, index }) {
  const isUpcoming =
    event.event_start_date && new Date(event.event_start_date) > new Date();

  const formattedDate = event.event_start_date
    ? new Date(event.event_start_date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <article
      className="reveal group bg-white border border-stone-200 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-[#9F8320]/5 transition-all duration-500 hover:-translate-y-1"
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <Link href={`/events/${event.slug}`} className="block">
        <div className="relative h-52 overflow-hidden">
          {event.image_url ? (
            <img
              src={event.image_url}
              alt={event.title}
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-navy to-navy-light flex items-center justify-center">
              <span className="font-serif text-3xl text-white/20 font-bold">
                {event.title?.charAt(0)}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="inline-block text-xs tracking-wider uppercase bg-[#9F8320]/90 text-white px-3 py-1.5 rounded-full font-medium">
              {isUpcoming ? "Upcoming" : "Past"}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-6">
        {formattedDate && (
          <div className="flex items-center gap-1.5 text-xs text-stone-400 mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>{formattedDate}</span>
          </div>
        )}

        <Link href={`/events/${event.slug}`}>
          <h3 className="font-serif text-lg text-[#1e3a8a] font-semibold mb-2 leading-snug group-hover:text-[#9F8320] transition-colors">
            {event.title}
          </h3>
        </Link>

        {event.ticket_price ? (
          <div className="flex items-center gap-3 mt-3 mb-4">
            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-700">
              <Ticket className="w-4 h-4 text-[#9F8320]" />
              ${event.ticket_price.toLocaleString()}
            </span>
            {event.early_bird_price && (
              <span className="text-xs text-stone-400 line-through">
                ${event.early_bird_price.toLocaleString()}
              </span>
            )}
          </div>
        ) : (
          <div className="mt-3 mb-4 h-[1.375rem]" aria-hidden="true" />
        )}

        <div className="flex items-center gap-3 pt-4">
          <Link
            href={`/events/${event.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#9F8320] hover:underline underline-offset-4 transition-all"
          >
            View Details
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
          {event.slug === "asia-adr-summit-2026-2nd-nepal-adr-week" ? (
            <a
              href="https://register.niac.org.np/"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold bg-[#9F8320]/10 hover:bg-[#9F8320]/20 text-[#9F8320] px-4 py-2 rounded-lg transition-all"
            >
              Register
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <Link
              href={`/events/${event.slug}/register`}
              className="ml-auto inline-flex items-center gap-1.5 text-sm font-semibold bg-[#9F8320]/10 hover:bg-[#9F8320]/20 text-[#9F8320] px-4 py-2 rounded-lg transition-all"
            >
              Register
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}

export default function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/events/`)
      .then((r) => r.json())
      .then((data) => {
        const items = data.results || data;
        setEvents(Array.isArray(items) ? items.map(normalizeEvent) : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Hero */}
      <PageHero
        eyebrow="Upcoming & Past Events"
        title="Events at NIAC"
        subtitle="Discover international conferences, summits, workshops, and ADR training programs hosted by the Nepal International ADR Center."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Events" },
        ]}
        align="center"
      />

      {/* Events List */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-32">
              <Loader2 className="w-8 h-8 text-[#9F8320] animate-spin" />
            </div>
          ) : events.length === 0 ? (
            <div className="text-center py-32">
              <p className="text-stone-400 text-lg">No events found.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {events.map((event, i) => (
                <EventCard key={event.slug} event={event} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
