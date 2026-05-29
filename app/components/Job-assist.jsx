import Link from 'next/link';
import Image from 'next/image';

/* ── Icons ── */
const ProfileIcon = () => (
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
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <line x1="10" y1="9" x2="8" y2="9" />
  </svg>
);

const SkillGapIcon = () => (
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

const LearningPathIcon = () => (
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
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const CertificationIcon = () => (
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
    <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
    <line x1="8" y1="21" x2="16" y2="21" />
    <line x1="12" y1="17" x2="12" y2="21" />
  </svg>
);

const InterviewIcon = () => (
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
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="12" />
    <line x1="12" y1="16" x2="12.01" y2="16" />
  </svg>
);

const MentoringIcon = () => (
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
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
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

/* ── Program elements data ── */
const PROGRAM_ELEMENTS = [
  { title: 'Profile readiness',                  Icon: ProfileIcon      },
  { title: 'Skill gap assessment',               Icon: SkillGapIcon     },
  { title: 'ServiceNow learning path guidance',  Icon: LearningPathIcon },
  { title: 'Certification direction',            Icon: CertificationIcon },
  { title: 'Interview preparation',              Icon: InterviewIcon    },
  { title: 'Career mentoring',                   Icon: MentoringIcon    },
];

/* ── Component ── */
export default function JobAssistProgram() {
  return (
    <section className="bg-white py-10 lg:py-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

          {/* ── Left: image ── */}
          <div className="w-full lg:w-[46%] order-2 lg:order-1">
            <div
              className={[
                'relative overflow-hidden rounded-2xl',
                'shadow-[0_12px_48px_-8px_rgba(0,0,0,0.18)]',
                'ring-1 ring-black/[0.04]',
              ].join(' ')}
            >
              <Image
                src="/image/job-assist.jpeg"
                alt="ValueSetu Job Assist Program team collaborating around a table"
                width={720}
                height={540}
                className="w-full h-auto object-cover block"
              />
            </div>
          </div>

          {/* ── Right: copy ── */}
          <div className="w-full lg:w-[54%] flex flex-col order-1 lg:order-2">

            {/* Heading */}
            <h2
              className={[
                'text-[#0D1B2E] font-extrabold leading-[1.15] tracking-tight mb-5',
                'text-[2rem] sm:text-[2.4rem] lg:text-[2.75rem]',
              ].join(' ')}
            >
              Job Assist Program
            </h2>

            {/* Description */}
            <p className="text-slate-500 text-[0.9375rem] leading-relaxed mb-8 max-w-[520px]">
              The ValueSetu Job Assist Program helps ServiceNow professionals
              improve their market readiness through structured guidance, skill
              alignment, interview preparation, certification direction, and
              real-world project orientation.
            </p>

            {/* Subheading */}
            <p className="text-[#0D1B2E] text-[0.9375rem] font-bold mb-4">
              Program Elements:
            </p>

            {/* Cards grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-10">
              {PROGRAM_ELEMENTS.map(({ title, Icon }) => (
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
                href="/job-assist"
                className={[
                  'inline-flex items-center gap-2 rounded-full bg-[#E85D04]',
                  'px-6 py-[11px] text-sm font-semibold text-white whitespace-nowrap',
                  'hover:bg-[#cf5003] active:scale-[0.97] transition-all duration-200',
                  'shadow-[0_2px_8px_rgba(22,163,74,0.30)]',
                ].join(' ')}
              >
                Join Job Assist Program
                <ArrowIcon />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}