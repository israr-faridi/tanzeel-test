import Image from "next/image";
import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import ImageSection from "@/src/components/Carousel";
import Carousel from "@/src/components/Carousel";
import CompanyStats from "@/src/components/companystats";


export default function Home() {
  return (
<>
<Navbar/>
<Hero/>
<Carousel/>
<CompanyStats/>
</>
  );
}
