import Image from "next/image";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import FeaturedImage from "@/app/components/home/FeatureImage";
import Ticker from "@/app/components/home/Ticker";
import CardGrid from "@/app/components/cars/CarGrid";
import FeatureBand from "@/app/components/home/FeatureBand";
import ModelStrip from "@/app/components/home/ModelStrip";

export default function Home() {
  return (
    <>
      <Header />
      <FeaturedImage />
      <Ticker />
      <CardGrid filter="off" showPost={3} />
      <FeatureBand />
      <ModelStrip />
      <Footer />
    </>
  );
}
