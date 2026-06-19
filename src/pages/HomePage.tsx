import { Layout } from '../components/layout';
import {
  HeroSection,
  FeaturedJobs,
  CategorySection,
  FeaturedCompanies,
  WhyChooseUs,
  CTASection,
} from '../components/home';

export function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <FeaturedJobs />
      <CategorySection />
      <FeaturedCompanies />
      <WhyChooseUs />
      <CTASection />
    </Layout>
  );
}
