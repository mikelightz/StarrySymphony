import { useState, useEffect } from 'react';
import { createImageUrlBuilder } from '@sanity/image-url';
import { client } from '../sanityClient'; // Adjust path to your sanityClient.js file
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { HeadingReveal } from '@/components/EditorialReveal';
import {
  EDITORIAL_EASE,
  EDITORIAL_VIEWPORT,
  imageBreathReveal,
} from '@/lib/animations';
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
    <div className="pt-28 pb-24 md:pt-36 md:pb-32">
      <div className="container-custom max-w-4xl">
        <HeadingReveal
          as="h1"
          animateOnMount
          wrapperClassName="mb-16 md:mb-20 text-center"
          className="font-playfair tracking-widest uppercase font-light text-4xl md:text-5xl text-foreground"
        >
          Offerings
        </HeadingReveal>

        {/* Map through the dynamic Sanity offerings */}
        {offerings.map((offering, idx) => {
          const titleSlug = toAnchorId(offering.title);
          const anchorId = offering.slug?.current || titleSlug || offering._id;

          return (
            <motion.div
              key={offering._id}
              id={anchorId}
              data-title-slug={titleSlug || undefined}
              className="mb-20 md:mb-24 scroll-mt-28"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.95,
                ease: EDITORIAL_EASE,
                delay: idx === 0 ? 0 : 0.08,
              }}
              viewport={EDITORIAL_VIEWPORT}
            >
              <div className="bg-muted/35 backdrop-blur-sm p-8 md:p-10 rounded-2xl border border-white/25 shadow-[0_8px_28px_rgba(60,42,30,0.07)] transition-all duration-500 ease-out hover:shadow-[0_12px_36px_rgba(60,42,30,0.1)]">
                <div className="flex flex-col md:flex-row gap-8 md:gap-10">

                  {/* Image rendering (handling Sanity image URLs) */}
                  {offering.image && (
                    <motion.div
                      className="group md:w-1/3 rounded-xl overflow-hidden shadow-[0_8px_24px_rgba(60,42,30,0.08)]"
                      initial="hidden"
                      whileInView="visible"
                      viewport={EDITORIAL_VIEWPORT}
                      variants={imageBreathReveal}
                    >
                      <img
                        src={urlFor(offering.image).url()}
                        alt={offering.title}
                        className="w-full aspect-[3/4] object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </motion.div>
                  )}

                  <div className="md:w-2/3">
                    <h2 className="font-playfair tracking-widest uppercase font-light text-2xl mb-4 text-copper">
                      {offering.title}
                    </h2>
                    <p className="text-espresso mb-4 leading-relaxed">{offering.subtitle}</p>
                    <p className="text-espresso mb-4 leading-relaxed">{offering.description}</p>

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
                    <div className="flex flex-col sm:flex-row gap-4 mt-6">
                      <a
                        href={offering.externalUrl || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center justify-center gap-2.5 bg-ambar-rustico text-cloth px-9 py-3.5 rounded-full text-center font-lato tracking-widest text-xs uppercase hover:bg-opacity-90 active:scale-[0.98] transition-all duration-500 ease-out w-full sm:w-auto shadow-[0_6px_20px_rgba(60,42,30,0.08)]"
                      >
                        <span>{offering.ctaLabel || "RESERVE YOUR SPOT"}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-500 ease-out group-hover:translate-x-1" />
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