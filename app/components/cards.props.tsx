"use client";

import React from "react";
import { motion } from "framer-motion";

interface PropsCardType {
  icon: React.ReactNode;
  heading: string;
  text: string;
}

const PropsCard = ({ icon, heading, text }: PropsCardType) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.3 }}
      viewport={{ once: true }}
      className="
        w-full
        rounded-2xl
        border
        bg-white
        p-5
        sm:p-6
        shadow-md
        hover:shadow-2xl
        transition-all
        duration-300
      "
    >
      <div
        className="
          mb-4
          flex
          h-14
          w-14
          sm:h-16
          sm:w-16
          items-center
          justify-center
          rounded-full
          bg-blue-100
          text-3xl
          sm:text-4xl
          text-blue-600
        "
      >
        {icon}
      </div>

      <h2
        className="
          mb-3
          text-xl
          sm:text-2xl
          font-bold
          text-gray-800
        "
      >
        {heading}
      </h2>

      <p
        className="
          text-sm
          sm:text-base
          leading-6
          text-gray-600
        "
      >
        {text}
      </p>
    </motion.div>
  );
};

export default PropsCard;