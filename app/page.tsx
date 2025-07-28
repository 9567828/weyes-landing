import Header from "@/components/common/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import BulkSMS from "../components/BulkSMS";
import TargetSMS from "../components/TargetSMS";
import CPAmarketing from "../components/CPAmarketing";
import Qna from "../components/Qna";
import Footer from "../components/common/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <BulkSMS />
        <TargetSMS />
        <CPAmarketing />
        <Qna />
      </main>
      <Footer />
    </>
  );
}
