import { useEffect } from 'react';
import { useTranslation } from '../i18n/useTranslation';
import HeroSection from '../components/home/HeroSection';
import HowItWorks from '../components/home/HowItWorks';
import FeaturesShowcase from '../components/home/FeaturesShowcase';
import SupportedDocuments from '../components/home/SupportedDocuments';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import FAQSection from '../components/home/FAQ';

export default function HomePage() {
  const { t } = useTranslation();

  useEffect(() => {
    document.title = t('meta.title');
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('meta.description'));
  }, [t]);

  return (
    <>
      <HeroSection />
      <HowItWorks />
      <FeaturesShowcase />
      <SupportedDocuments />
      <Testimonials />
      <CTASection />
      <FAQSection />
    </>
  );
}
