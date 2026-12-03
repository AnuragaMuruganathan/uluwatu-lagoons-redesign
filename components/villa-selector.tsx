"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ResponsiveImage } from "./responsive-image";
import { villas } from "@/data/villas";

export function VillaSelector() {
  const [selected, setSelected] = useState(0);
  const villa = villas[selected];

  return (
    <div className="villa-selector">
      <div className="villa-tabs" role="tablist" aria-label="Choose a villa">
        {villas.map((item, index) => (
          <button
            key={item.name}
            type="button"
            role="tab"
            id={`villa-tab-${index}`}
            aria-selected={selected === index}
            aria-controls="villa-panel"
            className={selected === index ? "selected" : ""}
            onClick={() => setSelected(index)}
          >
            {item.name}
          </button>
        ))}
      </div>
      <div className="villa-visual">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            className="villa-image-motion"
            key={villa.image}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
          >
            <ResponsiveImage
              name={villa.image}
              alt={`${villa.name} private villa and pool at Uluwatu Lagoons`}
              width={1200}
              height={800}
              sizes="(max-width: 900px) 100vw, 48vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="villa-details" id="villa-panel" role="tabpanel" aria-labelledby={`villa-tab-${selected}`}>
        <AnimatePresence initial={false} mode="wait">
          <motion.div
            key={villa.name}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.25 }}
          >
            <h3>{villa.name}</h3>
            <p>{villa.description}</p>
            <ul>{villa.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            <a className="button" href={villa.booking} target="_blank" rel="noreferrer">Book this villa</a>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
