import Hero from '../components/home/Hero.jsx';
import IntroSection from '../components/home/IntroSection.jsx';
import FeaturedMenu from '../components/home/FeaturedMenu.jsx';
import WhyChooseUs from '../components/home/WhyChooseUs.jsx';
import Testimonials from '../components/home/Testimonials.jsx';
import CtaBanner from '../components/home/CtaBanner.jsx';

function Home() {
  return (
    <>
      <Hero />
      <IntroSection />
      <FeaturedMenu />
      <WhyChooseUs />
      <Testimonials />
      <CtaBanner />
    </>
  );
}

export default Home;
