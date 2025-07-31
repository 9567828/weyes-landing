"use client";

import { Variants } from "motion";
import style from "../styles/module/cpamarketing.module.css";
import { useAnimation } from "motion/react";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { motion } from "framer-motion";
import PrimaryBtn from "./common/PrimaryBtn";

const cardList = [
  {
    src: "/imgs/icons/ic_graph-up.svg",
    title: "성과형 광고",
    content: "WEYES CPA는 성과가 있을 때만 비용을 지불하는 스마트한 성과형 광고입니다.",
    bgColor: "#FCEEE4",
  },
  {
    src: "/imgs/icons/ic_coin_22x22.svg",
    title: "효율적인 예산집행",
    content: "데이터 분석과 알고리즘 최적화를 통해 낭비 없는 예산 집행과 높은 수익률을 만들어냅니다.",
    bgColor: "#E4FFEE",
  },
  {
    src: "/imgs/icons/ic_bar-chart-line.svg",
    title: "매출증대전략",
    content: "전환율을 높이고 매출을 직접적으로 끌어올리는 전략, 이것이 WEYES의 차별점입니다. ",
    bgColor: "#EAF9FF",
  },
];

const textVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      delayChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 },
};

export default function CPAmarketing() {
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
    <section id="cpa" className={style.section} ref={ref}>
      <div className={style.titleWrap}>
        <div className={style.title}>
          <svg width="168" height="37" viewBox="0 0 168 37" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M0 0.580783H3.46078C5.02081 0.580783 6.24013 1.45765 6.72785 2.92256L13.5059 23.9328L22.086 0.580783H23.9384L32.6154 23.983L39.345 2.96926C39.831 1.45765 41.0503 0.580783 42.612 0.580783H46.1212L33.9316 36.2695H32.2747L23.0131 12.1357L13.748 36.2695H12.1395L0 0.580783Z"
              fill="#3F456D"
            />
            <path
              d="M48.8926 0.580783H74.0018V2.57839C74.0018 4.28716 73.0264 5.26088 71.2709 5.26088H54.4997V16.3264H69.8579V18.2289C69.8579 19.9861 68.8842 20.9598 67.127 20.9598H54.4997V31.5877H71.2225C72.9295 31.5877 74.0018 32.7102 74.0018 34.3688V36.2695H48.8926V0.580783Z"
              fill="#3F456D"
            />
            <path
              d="M90.3073 36.2695V22.717L76.8516 0.580783H81.2411C82.6057 0.580783 83.678 1.21379 84.3612 2.38468L93.0382 17.352L101.667 2.38468C102.352 1.16536 103.424 0.580783 104.887 0.580783H109.176L95.9645 22.717V33.2463C95.9645 35.1972 94.9407 36.2695 92.9898 36.2695H90.3073Z"
              fill="#3F456D"
            />
            <path
              d="M112.211 0.580783H137.32V2.57839C137.32 4.28716 136.345 5.26088 134.589 5.26088H117.818V16.3264H133.176V18.2289C133.176 19.9861 132.201 20.9598 130.445 20.9598H117.818V31.5877H134.539C136.246 31.5877 137.32 32.7102 137.32 34.3688V36.2695H112.211V0.580783Z"
              fill="#3F456D"
            />
            <path
              d="M139.918 32.0763L141.136 30.3208C142.063 28.9078 143.477 28.7608 145.037 29.5909C147.815 31.151 151.13 32.2233 154.496 32.2233C159.565 32.2233 162.393 29.9801 162.393 26.566C162.393 22.4221 158.199 21.5936 153.374 20.6182C149.133 19.7897 139.918 18.7676 139.918 10.625C139.918 2.48409 147.376 -0.00296808 153.178 -0.00296808C158.396 -0.00296808 162.492 1.60549 165.856 4.09082L164.636 5.79959C163.709 7.21261 162.248 7.45474 160.736 6.72488C158.199 5.45541 155.715 4.77398 152.886 4.77398C149.911 4.77398 145.525 5.9933 145.525 10.3811C145.525 14.6219 151.57 15.3051 155.52 16.0366C160.785 16.9135 168 18.3283 168 26.3723C168 33.4893 162.54 37.002 154.69 37.002C148.107 37.002 143.671 35.0009 139.918 32.0763Z"
              fill="#3F456D"
            />
          </svg>
          <p className="head-bold">CPA</p>
        </div>
        <p className="title-bold">ROI로 증명 되는 매출 성장의 핵심</p>
      </div>
      <div className={style.content}>
        <div className={style.right}>
          <motion.div className={style.textCardWrap} initial="hidden" animate={controls} variants={textVariants}>
            {cardList.map((c, i) => (
              <motion.div key={i} variants={item} className={style.card}>
                <div className={style.cardHead}>
                  <div className={style.iconWrap} style={{ backgroundColor: `${c.bgColor}` }}>
                    <img src={c.src} alt={c.title} />
                  </div>
                  <p className="body-bold">{c.title}</p>
                </div>
                <p className={`bodyS-medium ${style.contentTxt}`}>{c.content}</p>
              </motion.div>
            ))}
          </motion.div>
          <motion.div
            className="title-medium"
            style={{ textAlign: "center" }}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: cardList.length * 0.5 + 0.3 }}
          >
            확실한 성과를 원하는 순간, 답은 WEYES CPA입니다.
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: cardList.length * 0.6 + 0.4 }}
          >
            <PrimaryBtn href="https://happysms.co.kr/" target="_blank" isBlank={true} label="지금시작하기" />
          </motion.div>
        </div>
        <div className={style.imgWrap}>
          <img src="/imgs/section_img.svg" alt="위예스 cpa 마케팅" />
        </div>
      </div>
    </section>
  );
}
