import Link from 'next/link';
import Image from 'next/image';

const FEATURE_TAGS = [
  'Right Talent',
  'Faster Delivery',
  'Platform Governance',
  'AI-Led Operations',
  'Industry Workflows',
  'Value Realization',
];

export default function Hero() {
  return (
    <section className="bg-white pt-16 lg:pt-[75px]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col lg:flex-row items-center gap-10 lg:gap-14 py-10 sm:py-14 lg:py-16">

          {/* ── Left: copy ── */}
          <div className="w-full lg:w-[54%] flex flex-col">

            {/* Tagline */}
            <span className="text-[#E85D04] text-[0.6875rem] font-bold tracking-[0.18em] uppercase mb-5 select-none">
              ServiceNow Focus
            </span>

            {/* Heading */}
            <h1
              className={[
                'text-[#0D1B2E] font-extrabold leading-[1.1] tracking-tight mb-6',
                'text-[2.25rem] sm:text-[2.75rem] lg:text-[3.25rem] xl:text-[3.5rem]',
              ].join(' ')}
            >
              ValueSetu — Bridging ServiceNow Challenges to Measurable Platform Value
            </h1>

            {/* Body copy */}
            <p className="text-slate-500 text-[0.9375rem] leading-relaxed mb-8 max-w-[490px]">
              We help enterprises maximize their ServiceNow investment through specialist
              talent, advisory, consulting, implementation, and AI-led platform governance.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-10">
              <Link
                href="/services"
                className={[
                  'inline-flex items-center gap-2 rounded-full bg-[#E85D04]',
                  'px-6 py-[11px] text-sm font-semibold text-white whitespace-nowrap',
                  'hover:bg-[#cf5003] active:scale-[0.97] transition-all duration-200',
                ].join(' ')}
              >
                Explore Our Services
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
              </Link>

              <Link
                href="/contact"
                className={[
                  'inline-flex items-center rounded-full border border-gray-300',
                  'px-6 py-[11px] text-sm font-semibold text-[#0D1B2E] whitespace-nowrap',
                  'hover:border-[#0D1B2E] hover:bg-gray-50 active:scale-[0.97] transition-all duration-200',
                ].join(' ')}
              >
                Contact Us
              </Link>
            </div>

            {/* Feature pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3" style={{ maxWidth: 'fit-content' }}>
  {FEATURE_TAGS.map((tag) => (
    <span
      key={tag}
      className={[
        'inline-flex items-center justify-center rounded-full border border-gray-200 bg-white',
        'px-3.5 py-1.5 text-[0.75rem] font-medium text-[#0D1B2E]',
        // 'hover:bg-gray-100 transition-colors duration-200 ',
        'hover:border-orange-200 hover:shadow-sm transition-all duration-200',
      ].join(' ')}
    >
      {tag}
    </span>
  ))}
</div>
          </div>

          {/* ── Right: image card ── */}
          <div className="w-full lg:w-[46%]">
            <div
              className={[
                'relative overflow-hidden rounded-2xl',
                'shadow-[0_12px_48px_-8px_rgba(0,0,0,0.18)]',
                'ring-1 ring-black/[0.04]',
              ].join(' ')}
            >
              <Image
                src="/image/setu_image-1.png"
                alt="Modern enterprise building with digital technology overlay"
                width={720}
                height={540}
                className="w-full h-auto object-cover block"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}