"use client";

import site from "@/constants/site";
import Section from "../ui/Section";
import Button from "../ui/Button";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <Section>

      <div className="w-full text-center">

        <p className="mb-5 uppercase tracking-[0.4em] text-gray-500">
          Welcome
        </p>

        <h1 className="text-7xl md:text-9xl font-bold">
          {site.shortName}
        </h1>

        <h2 className="mt-6 text-2xl md:text-4xl text-gray-300">
          {site.role}
        </h2>

        <p className="mt-3 text-gray-500">
          {site.company}
        </p>

        <div className="mt-12 flex justify-center gap-5">

          <Button>
            View Projects
          </Button>

          <Button variant="secondary">
            Gallery
          </Button>

        </div>

      </div>

      <ChevronDown
        size={34}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-gray-500"
      />

    </Section>
  );
}