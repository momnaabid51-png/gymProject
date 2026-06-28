import Hero from "@/components/home/Hero";
import ValueProps from "@/components/home/ValueProps";
import BestSellers from "@/components/home/BestSellers";
import CategoryFeature from "@/components/home/CategoryFeature";
import TrustedBy from "@/components/home/TrustedBy";
import Reviews from "@/components/home/Reviews";
import InstagramFeed from "@/components/home/InstagramFeed";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ValueProps />
      <BestSellers />
      <CategoryFeature />
      <TrustedBy />
      <Reviews />
      <InstagramFeed />
    </>
  );
}
