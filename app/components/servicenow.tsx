// Service now
import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
} from "react-icons/fa";
import PropsCard from "./cards.props";


export default function ServiceNow() {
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
               text-gray-900
            "
          >
           Our ServiceNow Capabilities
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
           Comprehensive ServiceNow services to drive your platform success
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
            heading="Resource Augmentation"
            text="Certified and experienced ServiceNow professionals for projects, AMS, platform support, and scale-up needs."
          />

          <PropsCard
            icon={<FaLaptopCode />}
            heading="Advisory"
            text="Strategic guidance to improve platform adoption, governance, roadmap, operating model, and value realization."
          />

          <PropsCard
            icon={<FaMobileAlt />}
            heading="Consulting"
            text="Process, platform, and workflow consulting to align ServiceNow with business priorities and enterprise outcomes."
          />
          <PropsCard
            icon={<FaMobileAlt />}
            heading="Implementation"
            text="End-to-end ServiceNow implementation support across selected workflows, integrations, customizations, testing, deployment, and stabilization."
          />
          <PropsCard
            icon={<FaMobileAlt />}
            heading="Managed Delivery Support"
            text="Structured support for enhancement backlogs, production stability, platform health, and continuous improvement."
          />
        </div>

      </div>
    </main>
  );
}