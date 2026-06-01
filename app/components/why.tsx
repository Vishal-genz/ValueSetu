// why valuesetu

import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
} from "react-icons/fa";
import PropsCard from "./cards.props";


export default function Why() {
  return (
    <main
      className="
        min-h-screen
        bg-white-100
        px-4
        py-10
        sm:px-6
        lg:px-12
      "
    >
      <div className="mx-auto max-w-7xl">

        <div className="mb-10 text-center">
          <h1
            className="
              text-3xl
              sm:text-4xl
              md:text-5xl
              font-bold
              // text-gray-900
            "
          >
            Why ValueSetu
          </h1>

          <p
            className="
              mt-4
              text-sm
              sm:text-base
              text-gray-600
              max-w-2xl
              mx-auto
            "
          >
           We bridge the gap between ServiceNow capabilities and measurable business outcomes
          </p>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            gap-6
          "
        >
          <PropsCard
            icon={<FaCode />}
            heading="Specialist ServiceNow Focus"
            text="Deep ServiceNow capability across platform, workflows, delivery, and support."
          />

          <PropsCard
            icon={<FaLaptopCode />}
            heading="Talent + Transformation"
            text="We combine resource augmentation with advisory thinking, so clients get people who understand outcomes, not just tasks."
          />

          <PropsCard
            icon={<FaMobileAlt />}
            heading="Faster Value Realization"
            text="We help clients reduce delays, improve delivery velocity, and unlock more value from existing ServiceNow investments."
          />
          <PropsCard
            icon={<FaMobileAlt />}
            heading="AI-Ready Platform Governance"
            text="We help enterprises move towards AI-enabled operations through structured control, visibility, and platform discipline"
          />
        </div>

      </div>
    </main>
  );
}