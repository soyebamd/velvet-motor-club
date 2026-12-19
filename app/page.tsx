import Image from "next/image";
import FeaturedImage from "@/app/components/home/FeatureImage";
import Ticker from "@/app/components/home/Ticker";
import CardGrid from "@/app/components/cars/CarGrid";
import FeatureBand from "@/app/components/home/FeatureBand";
import ModelStrip from "@/app/components/home/ModelStrip";

export default function Home() {
  return (
    <>
      <FeaturedImage />
      <Ticker />
      <CardGrid
        filter="off"
        showPost={3}
        tag={"Hand-picked icons"}
        type={"The collection"}
      />
      <FeatureBand />
      <ModelStrip />
      <CardGrid
        filter="off"
        showPost={3}
        tag={"From the journal"}
        type={"Stories for the road"}
        isBlog={true}
      />
    </>
  );
}
