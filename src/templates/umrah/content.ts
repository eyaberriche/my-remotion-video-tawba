import React, { useContext } from "react";

export type UmrahContent = {
  media: { images: string[] };
  campaign: { title: string };
  hook: string[];
  hookDurationSeconds: number;
  voiceoverScript: string;
  hookMarketing: { headline: string; subheadline: string; supportingLabels: string[] };
  reveal: string;
  days: { number: string; label: string; benefits: string[] };
  flight: { title: string; from: string; to: string; details: string };
  price: { title: string; amount: string; currency: string; suffix: string };
  dates: { title: string; airline: string; departures: { date: string; price?: string }[] };
  makkah: {
    city: string;
    hotel: string;
    rating: string;
    walkingDistance: string;
    address: string;
  };
  madinah: {
    city: string;
    hotel: string;
    brand: string;
    walkingDistance: string;
  };
  landmarks: { title: string; items: string[] };
  reviews: { title: string; introDurationSeconds: number; durationSeconds: number };
  guidance: { title: string; subtitle: string; details: string };
  closing: string;
};

export const UmrahContentContext = React.createContext<UmrahContent | null>(null);

export const useUmrahContent = () => {
  const content = useContext(UmrahContentContext);
  if (!content) {
    throw new Error("Umrah scenes must be rendered inside UmrahContentContext.Provider");
  }
  return content;
};
