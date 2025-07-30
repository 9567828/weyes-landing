"use client";

import { useAnimation } from "motion/react";
import style from "../styles/module/hero.module.css";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { motion, Variants } from "framer-motion";

const textVariants: Variants = {
  hidden: { opacity: 0, left: "40%" },
  visible: {
    left: "50%",
    opacity: 1,
    transition: {
      duration: 2.5,
      ease: "easeInOut",
    },
  },
};

export default function Hero() {
  const controls = useAnimation();

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.3,
  });
  useEffect(() => {
    if (inView) {
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [inView, controls]);

  return (
    <section id="hero" className={style.section} ref={ref}>
      <div className={style.bg}></div>
      <motion.div className={`head-medium ${style.txtWrap}`} initial="hidden" animate={controls} variants={textVariants}>
        <div className={style.logo}>
          <img src="/imgs/icons/logo-horizontal.svg" alt="위예스로고" />
        </div>
        <div className={style.txt}>
          <p>
            고객의 성공을 <span>최우선</span>으로
          </p>
          <p>성과 중심의 데이터와 기술로 완성 하는</p>
          <p>
            <span>스마트 마케팅 광고대행사</span> 입니다
          </p>
        </div>
      </motion.div>
    </section>
  );
}
