import Image from "next/image";
import Banner from "./components/Banner";
import About from "./components/About";
import Services from "./components/Services";

export default function Home() {
  return (
    <>
      <Banner />
      <About />
      <Services />
    </>
  );
}
