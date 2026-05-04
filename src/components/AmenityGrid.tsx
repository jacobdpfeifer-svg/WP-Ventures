"use client";

import { motion } from "framer-motion";
import {
  Flame,
  Bath,
  Mountain,
  Wifi,
  ChefHat,
  ThermometerSun,
  Car,
  Eye,
  Trees,
  PawPrint,
  Dumbbell,
  Tv,
  ArrowUpDown,
  TreePine,
  BedDouble,
} from "lucide-react";
import type { Amenity } from "@/data/properties";

const iconMap = {
  fireplace: Flame,
  hottub: Bath,
  ski: Mountain,
  wifi: Wifi,
  kitchen: ChefHat,
  sauna: ThermometerSun,
  garage: Car,
  view: Eye,
  deck: Trees,
  pets: PawPrint,
  gym: Dumbbell,
  tv: Tv,
  elevator: ArrowUpDown,
  forest: TreePine,
  linens: BedDouble,
} as const;

export function AmenityGrid({ amenities }: { amenities: Amenity[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-4">
      {amenities.map((a, i) => {
        const Icon = iconMap[a.icon];
        return (
          <motion.li
            key={a.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.04 }}
            className="flex items-start gap-3"
          >
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-steel-light">
              <Icon size={15} strokeWidth={1.5} />
            </span>
            <span className="pt-1.5 text-sm leading-tight text-slate-200">
              {a.name}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}
