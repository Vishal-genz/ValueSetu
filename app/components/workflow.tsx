// workflow

import {
  FaCode,
  FaLaptopCode,
  FaMobileAlt,
} from "react-icons/fa";
import PropsCard from "./cards.props";


export default function WorkFlow() {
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
           Workflow Coverage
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
           Comprehensive ServiceNow workflows across technology, business services, and industry-specific needs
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
            heading="Technology Workflows"
            text="ServiceNow capabilities for IT, platform operations, enterprise service management, ITSM, ITOM, CMDB, ITAM, and workflow automation"
          />

          <PropsCard
            icon={<FaLaptopCode />}
            heading="Common Business Services"
            text="Extend ServiceNow beyond IT to support enterprise shared services, employee services, request management, knowledge, case management, and operational workflows."
          />

          <PropsCard
            icon={<FaMobileAlt />}
            heading="Industry Workflows"
            text="Industry-specific ServiceNow thinking for clients in banking, telecom, healthcare, manufacturing, retail, energy, utilities, and public sector."
          />
          
        </div>

      </div>
    </main>
  );
}
