import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';

interface WaitlistFormProps {
  variant?: 'inline' | 'sticky';
}

export function WaitlistForm({ variant = 'inline' }: WaitlistFormProps) {
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSuccess(true);

    // Reset after 3 seconds
    setTimeout(() => {
      setIsSuccess(false);
      setPhone('');
    }, 3000);
  }

  if (variant === 'sticky') {
    return (
      <motion.div
        className="fixed bottom-0 left-0 right-0 z-40 bg-text-primary text-text-inverse py-3 px-4 md:hidden border-t border-border-light shadow-[0_-4px_12px_rgba(0,0,0,0.08)]"
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2.5, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <form onSubmit={handleSubmit} className="container flex gap-2">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 123-4567"
            className="flex-1 px-3.5 py-2.5 bg-bg-primary text-text-primary text-sm border border-border-light focus:border-text-primary focus:outline-none focus:ring-1 focus:ring-text-primary transition-all"
            required
            disabled={isSubmitting || isSuccess}
          />
          <button
            type="submit"
            className="px-5 py-2.5 bg-bg-primary text-text-primary text-xs font-medium uppercase tracking-widest whitespace-nowrap border border-border-medium hover:bg-bg-secondary transition-colors duration-standard disabled:opacity-50"
            disabled={isSubmitting || isSuccess}
          >
            {isSuccess ? '✓ Joined' : isSubmitting ? '...' : 'Join'}
          </button>
        </form>
      </motion.div>
    );
  }

  return (
    <section className="py-5xl text-center bg-gradient-to-b from-bg-primary to-bg-secondary border-t border-border-light">
      <div className="container max-w-2xl px-6">
        <h2 className="font-display text-h1 font-semibold tracking-tight mb-4">
          Never Miss a Drop
        </h2>
        <p className="text-body text-text-secondary mb-10 leading-relaxed">
          Get SMS alerts for new releases, restocks, and exclusive early access.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 mb-5">
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(555) 123-4567"
            className="flex-1 px-5 py-4 border border-border-medium bg-bg-primary text-body focus:border-text-primary focus:outline-none focus:ring-2 focus:ring-text-primary/10 transition-all"
            required
            disabled={isSubmitting || isSuccess}
          />
          <button
            type="submit"
            className={`btn ${isSuccess ? 'btn-primary' : 'btn-primary'} whitespace-nowrap min-w-[180px]`}
            disabled={isSubmitting || isSuccess}
          >
            {isSuccess ? '✓ Joined Waitlist' : isSubmitting ? 'Joining...' : 'Join Waitlist'}
          </button>
        </form>

        <p className="text-xs text-text-muted">
          By submitting, you agree to receive SMS updates. Reply STOP to unsubscribe.
        </p>
      </div>
    </section>
  );
}
