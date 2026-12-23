import Faq from '@/components/home/Faq';
import IntegrationCloud from '@/components/home/IntegrationCloud';
import AboutCTA from '@/components/home/CTA';
import Feature from '@/components/home/Feature';
import Hero from '@/components/home/Hero';
import Integration from '@/components/home/Integration';
import Pricing from '@/components/home/Pricing';
import Services from '@/components/home/Services';
import VidgetSection from '@/components/home/VidgetSection';
import SelectedWork from '@/components/home/SelectedWork';
import { generateMetadata } from '@/utils/generateMetaData';

export const metadata = generateMetadata();

const Page = () => {
  return (
    <main className="bg-background-2 ">
      <Hero />
      <Feature />
      <IntegrationCloud />
      <Services />
      <SelectedWork />
      {/* <VidgetSection /> */}
      <Integration />
      <Pricing />
      <Faq />
      <AboutCTA />
    </main>
  );
};

export default Page;
