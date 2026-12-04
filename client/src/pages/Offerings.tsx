import { useState, useEffect } from 'react';
import { createImageUrlBuilder } from '@sanity/image-url';
import { client } from '../sanityClient'; // Adjust path to your sanityClient.js file
import { motion } from 'framer-motion';
import { fadeIn } from '@/lib/animations';
import ReadMore from "@/components/ReadMore";

interface ExploreItem {
  itemTitle?: string;
  itemDescription?: string;
}

interface Offering {
  _id: string;
  title?: string;
  slug?: { current?: string };
  subtitle?: string;
  description?: string;
  image?: any;
  exploreList?: ExploreItem[];
  exploreLabel?: string;
  price?: string;
  externalUrl?: string;
  ctaLabel?: string;
}

function toAnchorId(value?: string): string {
  return (value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

const builder = createImageUrlBuilder(client);
function urlFor(source: any) {
  return builder.image(source);
}

export default function Offerings() {
  const [offerings, setOfferings] = useState<Offering[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // GROQ query to grab all offerings ordered by your displayOrder field
    const query = `*[_type == "offering"] | order(displayOrder asc)`;
    client.fetch(query)
      .then((data) => {
        setOfferings(data || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error fetching offerings:', error);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (loading || offerings.length === 0) return;

    const scrollToHashTarget = () => {
      const hash = decodeURIComponent(window.location.hash.replace(/^#/, ''));
      if (!hash) return;

      const target =
        document.getElementById(hash) ??
        document.querySelector<HTMLElement>(`[data-title-slug="${CSS.escape(hash)}"]`);
      if (target) {
        requestAnimationFrame(() => {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }
    };

    scrollToHashTarget();
    window.addEventListener('hashchange', scrollToHashTarget);
    return () => window.removeEventListener('hashchange', scrollToHashTarget);
  }, [loading, offerings]);

  if (loading) {
    return <div className="text-center py-24">Loading offerings...</div>;
  }

  return (
    <div className="pt-24 pb-16">
      <div className="container-custom max-w-4xl">
        <motion.h1
          className="font-playfair tracking-widest uppercase font-light text-4xl md:text-5xl text-center mb-16 text-foreground"
          initial="hidden"
          animate="visible"
          variants={fadeIn}
        >
          Offerings
        </motion.h1>

        {/* Map through the dynamic Sanity offerings */}
        {offerings.map((offering) => {
          const titleSlug = toAnchorId(offering.title);
          const anchorId = offering.slug?.current || titleSlug || offering._id;

          return (
            <motion.div
              key={offering._id}
              id={anchorId}
              data-title-slug={titleSlug || undefined}
              className="mb-20 scroll-mt-28"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="bg-muted/40 p-8 rounded-xl shadow-md">
                <div className="flex flex-col md:flex-row gap-8">

                  {/* Image rendering (handling Sanity image URLs) */}
                  {offering.image && (
                    <div className="md:w-1/3 rounded-lg overflow-hidden">
                      <img
                        src={urlFor(offering.image).url()}
                        alt={offering.title}
                        className="w-full aspect-[3/4] object-cover"
                      />
                    </div>
                  )}

                  <div className="md:w-2/3">
                    <h2 className="font-playfair tracking-widest uppercase font-light text-2xl mb-4 text-copper">
                      {offering.title}
                    </h2>
                    <p className="text-espresso mb-4">{offering.subtitle}</p>
                    <p className="text-espresso mb-4">{offering.description}</p>

                    {/* Render dynamic bullet items if they exist */}
                    {offering.exploreList && offering.exploreList.length > 0 && (
                      <div className="mb-6 mt-8">
                        <h3 className="font-medium text-foreground mb-2">
                          {offering.exploreLabel || "In our sessions, we may explore:"}
                        </h3>
                        <ReadMore collapsedHeight="20px">
                          <ul className="list-disc pl-5 text-espresso space-y-2">
                            {offering.exploreList.map((item, index) => (
                              <li key={index}>
                                <b>{item.itemTitle}</b>
                                <p>{item.itemDescription}</p>
                              </li>
                            ))}
                          </ul>
                          <p className="text-espresso mt-4 mb-4">
                            Investment: {offering.price}
                          </p>
                        </ReadMore>
                      </div>
                    )}

                    {/* CTA Button */}
                    <div className="flex flex-col sm:flex-row gap-4">
                      <a
                        href={offering.externalUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-ambar-rustico text-cloth px-6 py-3 rounded-lg text-center hover:bg-opacity-90 active:scale-95 transform transition-transform duration-100 w-full sm:w-auto"
                      >
                        {offering.ctaLabel || "RESERVE YOUR SPOT"}
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}

      </div>
    </div>
  );
}