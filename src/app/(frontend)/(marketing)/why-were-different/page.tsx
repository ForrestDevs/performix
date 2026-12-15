import { Metadata } from 'next'
import { Testimonials } from './components/testimonials'

const headline = 'What Players Have to Say About Working With NCAA D1 Hockey Players'
const walkthroughHeadline = 'The Hockey Advantage You Might Be Missing'
const pageTitle = `${headline} | Performix`
const description = 'Hear what players have to say about working with NCAA D1 hockey players.'
const whyWereDifferentLoomUrl =
  'https://www.loom.com/embed/70efba29cfeb474ab90ce52c94ef6003?hideEmbedTopBar=true'

export const metadata: Metadata = {
  title: headline,
  description,
  keywords: 'hockey performance review, D1 coaches, player development',
  openGraph: {
    title: pageTitle,
    description,
    url: 'https://performix.ca/why-were-different',
    siteName: 'Performix',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: pageTitle,
    description,
  },
}

export default function DiscoverTheSystem() {
  return (
    <main className="min-h-screen bg-background pt-8 sm:pt-12">
      <Testimonials headline={headline} />

      <section className="w-full px-4 pb-12 sm:pb-20">
        <div className="mx-auto max-w-5xl space-y-5 sm:space-y-8">
          <h2 className="text-balance text-center text-3xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight font-['Space_Grotesk']">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0891B2] to-[#8B5CF6]">
              {walkthroughHeadline}
            </span>
          </h2>
          <div className="w-full bg-black/90 rounded-xl overflow-hidden aspect-video shadow-lg border border-border">
            <iframe
              src={whyWereDifferentLoomUrl}
              allowFullScreen
              title={walkthroughHeadline}
              className="block w-full h-full"
            />
          </div>
        </div>
      </section>
    </main>
  )
}
