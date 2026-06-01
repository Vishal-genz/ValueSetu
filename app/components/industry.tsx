// Industry-Focused ServiceNow Acceleration


import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
} from "react-icons/fa";
import PropsCard from "./cards.props";


export default function Industry() {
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
           Industry-Focused ServiceNow Acceleration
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
          Tailored ServiceNow expertise for your industry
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
            heading="Technology Services"
            text="Accelerate IT service delivery, platform operations, customer support, and technical workflows"
          />

          <PropsCard
            icon={<FaLaptopCode />}
            heading="Telecom"
            text="Improve service operations, customer workflows, field coordination, and platform-led operational efficiency."
          />

          <PropsCard
            icon={<FaMobileAlt />}
            heading="Banking & Financial Services"
            text="Strengthen operational control, risk visibility, service experience, and enterprise workflow discipline."
          />
          <PropsCard
            icon={<FaMobileAlt />}
            heading="Manufacturing"
            text="Optimize supply chain workflows, production support, asset management, and operational excellence."
          />
          
        </div>

      </div>
    </main>
  );
}
