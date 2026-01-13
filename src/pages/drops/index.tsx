import Head from 'next/head';
import { Countdown } from '@/components/ui/Countdown';
import { WaitlistForm } from '@/components/ui/WaitlistForm';
import { RevealSection } from '@/components/animations/RevealSection';

export default function DropsPage() {
  // Mock data - in production, fetch from CMS/API
  const nextDrop = {
    name: 'SS26 Collection',
    description: 'Our boldest collection yet. Limited quantities. Engineered for warriors.',
    date: new Date('2026-01-20T12:00:00'),
    image: '/drops/ss26.jpg',
  };

  const pastDrops = [
    {
      id: '1',
      name: 'FW25 Collection',
      image: '/drops/fw25.jpg',
      soldOut: true,
    },
    {
      id: '2',
      name: 'SS25 Collection',
      image: '/drops/ss25.jpg',
      soldOut: true,
    },
    {
      id: '3',
      name: 'FW24 Collection',
      image: '/drops/fw24.jpg',
      soldOut: true,
    },
  ];

  return (
    <>
      <Head>
        <title>Drops — VSRL</title>
        <meta name="description" content="Never miss a drop. Limited. Intentional." />
      </Head>

      <div className="min-h-screen py-5xl">
        <div className="container">
          {/* Page Header */}
          <RevealSection>
            <div className="text-center mb-5xl">
              <h1 className="font-display text-h1 font-light tracking-wide mb-md">
                Upcoming Drops
              </h1>
              <p className="text-sm text-text-secondary font-light">Limited releases</p>
            </div>
          </RevealSection>

          {/* Next Drop (Featured) */}
          <RevealSection>
            <div className="max-w-4xl mx-auto mb-5xl">
              <div className="relative aspect-[16/9] mb-2xl overflow-hidden bg-bg-tertiary flex items-center justify-center">
                <span className="text-text-muted text-xs font-light tracking-wider">PREVIEW</span>
              </div>

              <div className="text-center">
                <h2 className="font-display text-h2 font-light tracking-wide mb-md">
                  {nextDrop.name}
                </h2>
                <p className="text-sm text-text-secondary font-light mb-2xl max-w-xl mx-auto leading-relaxed">
                  {nextDrop.description}
                </p>

                <div className="mb-2xl">
                  <p className="text-xs tracking-wider text-text-secondary mb-md font-light">
                    Drops 01.20.26 at 12PM PST
                  </p>
                  <Countdown targetDate={nextDrop.date} />
                </div>

                <a
                  href="#waitlist"
                  className="inline-block px-8 py-3 border border-text-primary text-xs font-normal tracking-wider uppercase transition-all duration-300 hover:bg-text-primary hover:text-bg-primary"
                >
                  Join Waitlist
                </a>
              </div>
            </div>
          </RevealSection>

          {/* Past Drops */}
          <RevealSection>
            <div className="border-t border-border-light pt-5xl">
              <h2 className="font-display text-h2 font-light tracking-wide text-center mb-3xl">
                Past Drops
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
                {pastDrops.map((drop) => (
                  <div key={drop.id} className="relative group">
                    <div className="relative aspect-[3/4] overflow-hidden bg-bg-tertiary mb-md">
                      <div className="w-full h-full bg-bg-tertiary opacity-50" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="px-6 py-2 bg-bg-primary/95 text-text-secondary text-xs font-light uppercase tracking-wider border border-border-light">
                          Sold Out
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xs font-normal text-center tracking-wide">{drop.name}</h3>
                  </div>
                ))}
              </div>
            </div>
          </RevealSection>
        </div>

        {/* Waitlist CTA */}
        <div className="mt-5xl">
          <WaitlistForm />
        </div>
      </div>
    </>
  );
}
