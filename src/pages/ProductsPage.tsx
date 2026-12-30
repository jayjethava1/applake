import { Section } from '../components/Section'
import { SEO } from '../components/SEO'
import { futureProducts } from '../data/siteData'

const liveProducts = [
  {
    name: 'Wedding Card Design',
    status: 'Live',
    tagline: 'Instant Indian Wedding Invitation Maker',
    description:
        'Choose elegant templates, personalise family lineage and multi-day wedding functions in English, Hindi, or Gujarati, and download high-resolution PNG and print-ready PDF cards directly in your browser.',
    highlights: [
      '12 Traditional & Modern Indian Templates',
      'English, Hindi & Gujarati Support',
      '100% Browser-Based Privacy (Zero Server Uploads)',
      'Instant High-Res PNG & Print-Ready PDF Downloads',
    ],
    url: 'https://weddingcarddesign.com',
    ctaLabel: 'Visit weddingcarddesign.com',
    badge: 'PNG & PDF Invites',
  },
  {
    name: 'BiodataFormat Studio',
    status: 'Live',
    tagline: '2-Minute Marriage Biodata Maker',
    description:
        'Create clean, print-ready A4 marriage biodatas with Hindu, Muslim, and community-specific layouts. Preview live in your browser with zero sign-up and download watermark-free PDFs or PNGs.',
    highlights: [
      '3 Free Watermark-Free Templates + 17 Premium Designs',
      'Dedicated Formats for Boy, Girl & Regional Communities',
      '100% Private Local-First Browser Editing',
      'Print-Ready A4 PDF & HD PNG Exports',
    ],
    url: 'https://biodataformatstudio.com',
    ctaLabel: 'Visit biodataformatstudio.com',
    badge: 'A4 Biodata PDF',
  },
]

export function ProductsPage() {
  return (
      <div>
        <SEO
            title="Products"
            description="Explore products by APPLAKE PRIVATE LIMITED, including MATRIMONIC, Wedding Card Design, and BiodataFormat Studio."
        />
        <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.3em] text-pink-300">Products</p>
            <h1 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">
              Focused product work for modern digital experiences.
            </h1>
            <p className="mt-6 text-lg text-zinc-400">
              Alongside our flagship platform MATRIMONIC, we build privacy-first wedding and family utilities used across India.
            </p>
          </div>
        </section>

        <Section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
          {/* Flagship Product */}
          <div className="rounded-[2rem] border border-pink-500/20 bg-pink-500/10 p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/10 px-3 py-1 text-xs font-medium text-pink-200">
                  Flagship · Active Development
                </div>
                <h2 className="mt-4 text-3xl font-semibold text-white">MATRIMONIC</h2>
                <p className="mt-4 text-zinc-400">
                  A modern matrimonial and relationship platform designed to help people build meaningful connections through technology.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-zinc-300">
                  <li>• Verified Profiles</li>
                  <li>• Smart Match Suggestions</li>
                  <li>• Real-Time Chat</li>
                  <li>• Privacy Controls</li>
                </ul>
              </div>
              <div className="rounded-[1.5rem] border border-white/10 bg-zinc-900/80 p-8">
                <div className="flex h-56 items-center justify-center rounded-[1.25rem] border border-dashed border-white/15 bg-gradient-to-br from-zinc-800 to-zinc-950">
                  <img src="/saathi-logo.svg" alt="MATRIMONIC logo" className="h-28 w-auto" />
                </div>
              </div>
            </div>
          </div>

          {/* Live Web Products */}
          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            {liveProducts.map((product) => (
                <div
                    key={product.name}
                    className="flex flex-col justify-between rounded-[2rem] border border-white/10 bg-white/5 p-8 lg:p-10"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {product.status}
                  </span>
                      <span className="rounded-full border border-white/10 bg-zinc-900/80 px-3 py-1 text-xs text-zinc-400">
                    {product.badge}
                  </span>
                    </div>

                    <h2 className="mt-5 text-2xl font-semibold text-white sm:text-3xl">{product.name}</h2>
                    <p className="mt-1 text-sm font-medium text-pink-300">{product.tagline}</p>
                    <p className="mt-4 text-zinc-400">{product.description}</p>

                    <ul className="mt-6 space-y-2 text-sm text-zinc-300">
                      {product.highlights.map((item) => (
                          <li key={item}>• {item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4">
                    <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-pink-400/30 bg-pink-500/15 px-5 py-2.5 text-sm font-medium text-pink-200 transition hover:border-pink-400/60 hover:bg-pink-500/25 hover:text-white"
                    >
                      {product.ctaLabel}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
            ))}
          </div>

          {/* Future Products */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold text-white">Future Products</h2>
            <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-6 text-zinc-400">
              {futureProducts[0]}
            </div>
          </div>
        </Section>
      </div>
  )
}
