"use client";

import Header from "@/components/common/Header";
import Hero from "../components/Hero";
import About from "../components/About";
import BulkSMS from "../components/BulkSMS";
import TargetSMS from "../components/TargetSMS";
import CPAmarketing from "../components/CPAmarketing";
import Qna from "../components/Qna";
import Footer from "../components/common/Footer";
import FloatingBtn from "./../components/common/FloatingBtn";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [isNearQna, setIsNearQna] = useState(false);
  const qnaRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNearQna(entry.isIntersecting);
      },
      {
        root: null,
        threshold: 0.1,
      }
    );

    if (qnaRef.current) {
      observer.observe(qnaRef.current);
    }

    return () => {
      if (qnaRef.current) observer.unobserve(qnaRef.current);
    };
  }, []);

  console.log(isNearQna);
  return (
    <>
      <Header />
      <Hero />
      <About />
      <main>
        <BulkSMS />
        <TargetSMS />
        <CPAmarketing />
        <Qna qnaRef={qnaRef} />
      </main>
      <Footer />
      {isNearQna ? null : <FloatingBtn />}
    </>
  );
}
