import TopBar from '@/components/TopBar';
import Hero from '@/components/Hero';
import AboutAndStack from '@/components/AboutAndStack';
import Timeline from '@/components/Timeline';
import FeaturedProject from '@/components/FeaturedProject';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <TopBar />
      <main>
        <Hero />
        <AboutAndStack />
        <Timeline />
        <FeaturedProject />
      </main>
      <Footer />
    </>
  );
}
