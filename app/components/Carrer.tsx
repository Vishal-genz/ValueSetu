import Link from 'next/link';
import Image from 'next/image';

/* ── Icons ── */
const CodeIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const ChartIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const BriefcaseIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
    <line x1="12" y1="12" x2="12" y2="12" />
    <path d="M2 12h20" />
  </svg>
);

const ArrowIcon = () => (
  <svg
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
    width="15"
    height="15"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

/* ── Career tracks data ── */
const CAREER_TRACKS = [
  { title: 'ServiceNow Developer',    Icon: CodeIcon      },
  { title: 'Business Analyst',        Icon: ChartIcon     },
  { title: 'Technical Lead',          Icon: BriefcaseIcon },
  { title: 'Platform Architect',      Icon: CodeIcon      },
  { title: 'AI Operations Analyst',   Icon: ChartIcon     },
];

/* ── Component ── */
export default function Career() {
  return (
    <section className="bg-slate-50 py-10 lg:py-10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: copy ── */}
          <div className="w-full lg:w-[55%] flex flex-col">

            {/* Heading */}
            <h2 className="text-[#0D1B2E] font-extrabold leading-[1.15] tracking-tight text-[2rem] sm:text-[2.4rem] lg:text-[2.75rem] mb-5">
              Careers 
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-[0.9375rem] leading-relaxed mb-8 max-w-[520px]">
              Join a specialist ServiceNow growth platform built for practitioners
              who want to work on meaningful enterprise challenges, build deep
              platform skills, and grow into future-ready consultants, architects,
              and delivery leaders.
            </p>

            {/* Career tracks subheading */}
            <p className="text-[#0D1B2E] text-[0.9375rem] font-bold mb-4">
              Career Tracks:
            </p>

            {/* Career track cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {CAREER_TRACKS.map(({ title, Icon }) => (
                <div
                  key={title}
                  className={[
                    'flex items-center gap-3.5 px-4 py-3.5 bg-white',
                    'border border-gray-200 rounded-xl',
                    'hover:border-orange-200 hover:shadow-sm transition-all duration-200',
                  ].join(' ')}
                >
                  <span className="flex-shrink-0 text-[#E85D04]">
                    <Icon />
                  </span>
                  <span className="text-[#0D1B2E] text-[0.875rem] font-medium leading-snug">
                    {title}
                  </span>
                </div>
              ))}
            </div>

            {/* CTA */}
            <div>
              <Link
                href="/careers"
                className={[
                  'inline-flex items-center gap-2 rounded-full bg-[#E85D04]',
                  'px-6 py-[11px] text-sm font-semibold text-white whitespace-nowrap',
                  'hover:bg-[#cf5003] active:scale-[0.97] transition-all duration-200',
                ].join(' ')}
              >
                Explore Careers
                <ArrowIcon />
              </Link>
            </div>
          </div>

          {/* ── Right: image ── */}
          <div className="w-full lg:w-[45%]">
            <div
              className={[
                'relative overflow-hidden rounded-2xl',
                'shadow-[0_12px_48px_-8px_rgba(0,0,0,0.18)]',
                'ring-1 ring-black/[0.04]',
              ].join(' ')}
            >
              <Image
                src="/image/carrer.jpeg"
                alt="ValueSetu team collaborating in a modern enterprise workspace"
                width={720}
                height={540}
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}