import Hero from '../components/sections/Hero';
import AboutSnippet from '../components/sections/AboutSnippet';
import CorePillars from '../components/sections/CorePillars';
import FeaturedCollection from '../components/sections/FeaturedCollection';
import FaqAccordion from '../components/sections/FaqAccordion';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <AboutSnippet />
      <CorePillars />
      <FeaturedCollection />
      <FaqAccordion />
    </div>
  );
}