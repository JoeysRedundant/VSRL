import Head from 'next/head';
import { RevealSection } from '@/components/animations/RevealSection';
import { motion } from 'framer-motion';

export default function AboutPage() {
  const values = [
    {
      letter: 'V',
      word: 'Vision',
      description: 'See beyond your limits. Visualize your highest self.',
    },
    {
      letter: 'S',
      word: 'Strength',
      description: 'Built through discipline, rep by rep, day by day.',
    },
    {
      letter: 'R',
      word: 'Respect',
      description: 'Earned through consistency. Never given, always proven.',
    },
    {
      letter: 'L',
      word: 'Loyalty',
      description: 'To the craft. To the grind. To becoming unstoppable.',
    },
  ];

  return (
    <>
      <Head>
        <title>About — VSRL</title>
        <meta
          name="description"
          content="Vision. Strength. Respect. Loyalty. Premium gym streetwear for those who refuse to settle."
        />
      </Head>

      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative h-screen flex items-center justify-center overflow-hidden bg-bg-secondary">
          <motion.div
            className="relative z-10 text-center text-text-primary px-lg"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-display font-light tracking-tight mb-md">
              About VSRL
            </h1>
            <p className="text-sm font-light text-text-secondary max-w-xl mx-auto">
              For those who train hard and refuse to settle
            </p>
          </motion.div>
        </section>

        <div className="container py-5xl">
          {/* Story Section */}
          <RevealSection>
            <div className="max-w-2xl mx-auto text-center mb-5xl">
              <h2 className="font-display text-h2 font-light tracking-wide mb-2xl">
                Our Story
              </h2>
              <div className="space-y-lg text-sm text-text-secondary font-light leading-loose">
                <p>
                  VSRL was born in the gym. Not as a fashion statement, but as a necessity.
                  We were tired of gear that couldn't keep up with our training. Tired of
                  settling for mediocre.
                </p>
                <p>
                  Every piece we create is engineered for performance first, style second.
                  But make no mistake—when you step out of the gym, you're carrying the
                  confidence of someone who puts in the work.
                </p>
                <p>
                  This is for the warriors. The dedicated. The ones who show up when no one
                  is watching. The ones who understand that discipline is freedom, and
                  strength is a lifestyle.
                </p>
              </div>
            </div>
          </RevealSection>

          {/* Values Grid */}
          <RevealSection>
            <div className="mb-5xl">
              <h2 className="font-display text-h2 font-light tracking-wide text-center mb-3xl">
                What We Stand For
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-xl">
                {values.map((value) => (
                  <motion.div
                    key={value.letter}
                    className="text-center p-2xl border border-border-light hover:border-text-primary transition-colors"
                    whileHover={{ y: -4 }}
                  >
                    <div className="font-display text-h1 font-light tracking-tight mb-md">
                      {value.letter}
                    </div>
                    <h3 className="font-display text-base font-normal tracking-wider uppercase mb-md">
                      {value.word}
                    </h3>
                    <p className="text-sm text-text-secondary font-light leading-relaxed">{value.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </RevealSection>

          {/* Mission Statement */}
          <RevealSection>
            <div className="text-center py-5xl border-t border-border-light">
              <h2 className="font-display text-h2 font-light tracking-wide mb-xl">
                Our Mission
              </h2>
              <p className="text-sm font-light max-w-2xl mx-auto leading-loose text-text-secondary">
                To create premium gear that empowers athletes to train harder, look sharper,
                and become the highest version of themselves.
              </p>
            </div>
          </RevealSection>
        </div>
      </div>
    </>
  );
}
