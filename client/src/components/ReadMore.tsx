import React, { useState } from "react";
import { motion } from "framer-motion";
import { EDITORIAL_EASE } from "@/lib/animations";

interface ReadMoreProps {
  children: React.ReactNode;
  collapsedHeight?: string;
}

const ReadMore = ({ children, collapsedHeight = "10rem" }: ReadMoreProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="relative">
      <motion.div
        className="overflow-hidden relative"
        initial={false}
        animate={{ height: isExpanded ? "auto" : collapsedHeight }}
        transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
        style={!isExpanded ? {
          WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
        } : undefined}
      >
        {children}
      </motion.div>

      {/* Button is now completely separate from the gradient */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="group relative mt-4 inline-block text-copper font-bold focus:outline-none uppercase tracking-wide text-sm pb-0.5"
      >
        <span>{isExpanded ? "Read Less" : "Read More"}</span>
        <span
          aria-hidden="true"
          className="block h-[1px] w-full bg-copper origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
        />
      </button>
    </div>
  );
};

export default ReadMore;
