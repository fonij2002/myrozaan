"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getCollections, type Collection } from "@/data/collections";
import { CollectionDetailDialog } from "./CollectionDetailDialog";

export function CollectionGrid() {
  const collections = getCollections();
  const [active, setActive] = useState<{
    collection: Collection;
    productId: string | null;
  } | null>(null);

  return (
    <section id="collections" className="relative bg-background py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        {collections.map((collection) => (
          <div key={collection.id} className="mb-24 last:mb-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9 }}
              className="mb-16 text-center"
            >
              <div className="mb-4 text-[10px] tracking-[0.5em] text-foreground/50">
                {collection.subtitle}
              </div>
              <h2 className="font-display text-4xl text-foreground md:text-6xl">
                {collection.name}
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-loose text-foreground/65 md:text-base">
                {collection.description}
              </p>
            </motion.div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {collection.products.map((product, i) => (
                <motion.button
                  key={product.id}
                  type="button"
                  onClick={() =>
                    setActive({ collection, productId: product.id })
                  }
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.08,
                    ease: "easeOut",
                  }}
                  className="group cursor-pointer text-right"
                >
                  <div
                    className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
                    style={{ backgroundColor: product.color }}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      width={1024}
                      height={1280}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                  </div>
                  <div className="mt-6 flex items-baseline justify-between gap-4 px-1">
                    <div>
                      <h3 className="font-display text-2xl text-foreground">
                        {product.name}
                      </h3>
                      <p className="mt-1.5 text-sm text-foreground/60">
                        {product.mood}
                      </p>
                    </div>
                    <span className="text-[10px] tracking-[0.3em] text-foreground/40">
                      {product.nameEnglish}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* <CollectionDetailDialog
        collection={active?.collection ?? null}
        activeProductId={active?.productId ?? null}
        open={!!active}
        onOpenChange={(o) => !o && setActive(null)}
      /> */}
    </section>
  );
}
