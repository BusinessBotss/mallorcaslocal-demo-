"use client";

import { useState } from "react";
import { usePlan } from "@/lib/plan-context";
import { getVenue } from "@/lib/preview-data";
import { VenueSheet } from "@/components/preview/VenueSheet";
import { GroupsScreen } from "./screens/GroupsScreen";
import { TripScreen } from "./screens/TripScreen";

// Reuse the public plan without copying or overwriting the separate legacy trip.
export function CedePlanner({itinerary}: {itinerary: boolean}) {
  const plan = usePlan();
  const [slug, open] = useState("");
  const venue = getVenue(slug);
  const trip = plan.items.map(item => item.venueSlug).filter(s => getVenue(s));
  const toggle = (s: string) => plan.isInPlan(s) ? plan.removeItem(s) : plan.addItem(s);
  const clear = () => trip.forEach(plan.removeItem);
  return <div className="max-w-[1200px] mx-auto pt-[var(--nav-height)]">
    {itinerary ?
      <TripScreen trip={trip} setTrip={clear} onClear={clear} toggle={toggle} onVenue={open}/> :
      <GroupsScreen onVenue={open} onTab={() => window.history.back()} inTrip={plan.isInPlan} toggle={toggle}/>}
    {venue && <VenueSheet venue={venue} inTrip={plan.isInPlan(slug)}
      onToggle={() => toggle(slug)} onClose={() => open("")}/>}
  </div>;
}
