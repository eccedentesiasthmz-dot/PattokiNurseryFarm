import { HomeSlider } from "@/components/sections/HomeSlider";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Categories } from "@/components/sections/Categories";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Landscaping } from "@/components/sections/Landscaping";
import { PlantExport } from "@/components/sections/PlantExport";
import { Statistics } from "@/components/sections/Statistics";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Process } from "@/components/sections/Process";
import { PaymentMethods } from "@/components/sections/PaymentMethods";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <HomeSlider />
      <Hero />
      <About />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <Landscaping />
      <PlantExport />
      <Statistics />
      <Gallery />
      <Testimonials />
      <Process />
      <PaymentMethods />
      <Contact />
    </>
  );
}
