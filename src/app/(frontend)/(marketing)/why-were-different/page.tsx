import { Metadata } from 'next'
import { Testimonials } from './components/testimonials'

const headline = 'Is Your Goal to Play NCAA Division I Hockey?'
const pageTitle = `${headline} | Performix`
const subtitle =
  "We'll text you shortly to set up your child's free 1-on-1 session with a D1 player."
const whyWereDifferentLoomUrl =
  'https://www.loom.com/embed/70efba29cfeb474ab90ce52c94ef6003?hideEmbedTopBar=true'

export const metadata: Metadata = {
  title: headline,
  description: subtitle,
  keywords: 'hockey performance review, D1 coaches, player development',
  openGraph: {
    title: pageTitle,
    description: subtitle,
    url: 'https://performix.ca/why-were-different',
    siteName: 'Performix',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description: subtitle,
  },
}

export default function DiscoverTheSystem() {
  return (
    <main className="bg-background min-h-screen">
      <section className="relative overflow-hidden pt-16 pb-12">
        <div className="absolute inset-0 overflow-hidden pointer-events-none select-none -z-10">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#0891B2]/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#8B5CF6]/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-6xl mx-auto space-y-10 animate-fade-in-up text-center">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight font-['Space_Grotesk']">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#8B5CF6]">
                  {headline}
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">{subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <Testimonials />

      <section className="w-full px-4">
        <div className="max-w-5xl mx-auto space-y-8 pb-20">
          <h2 className="text-center text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight font-['Space_Grotesk']">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#8B5CF6]">
              How Performix Hockey Works
            </span>
          </h2>
          <div className="w-full bg-black/90 rounded-xl overflow-hidden aspect-video flex items-center justify-center shadow-lg border border-border">
            <iframe
              src={whyWereDifferentLoomUrl}
              allowFullScreen
              title="How Performix Hockey Works"
              className="w-full h-full min-h-[300px]"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
