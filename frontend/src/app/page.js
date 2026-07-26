import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import CategoryShowcase from "@/components/CategoryShowcase";
import ParticleText from "@/components/ParticleText";
import CustomerReviews from "@/components/CustomerReviews";

export default function Home() {
  return (
    <>
      <Hero />
      <ParticleText text="LUXURY" />
      <CategoryShowcase />
      <ParticleText text="ELEGANCE" />
      <ProductGrid />
      <CustomerReviews />
    </>
  );
}
