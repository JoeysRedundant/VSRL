import '@/styles/globals.css';
import type { AppProps } from 'next/app';
import { AnimatePresence, motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { pageVariants } from '@/utils/motion';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Header />

      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          key={router.pathname}
          variants={pageVariants}
          initial="initial"
          animate="enter"
          exit="exit"
          className="pt-20"
        >
          <Component {...pageProps} />
        </motion.main>
      </AnimatePresence>

      <Footer />
    </>
  );
}
