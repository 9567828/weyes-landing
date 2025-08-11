"use client";
import { useAnimation } from "motion/react";
import style from "../styles/module/targetsms.module.css";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { motion } from "framer-motion";

const bottomList = [
  {
    title: "데이터 분석",
    src: "/imgs/icons/ic_pie-chart.svg",
    content:
      "3억 3천 건 이상의 데이터를 성별·연령·지역·소비 패턴을 다각도로 분석 후 전환 가능성이 높은 고객군만 세밀하게 추출합니다.",
  },
  {
    title: "효율적 광고",
    src: "/imgs/icons/ic_megaphone.svg",
    content: "정확히 반응할 고객에게만 메시지를 전달해 불필요한 발송을 최소화하고, 광고 효율을 최대화합니다.",
  },
];

const container = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5,
      delayChildren: 0.5,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0 },
};

export default function TargetSMS() {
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
    <section id="target" className={style.section} ref={ref}>
      <div className={style.inner}>
        <div className={style.titWrap}>
          <h1 className={`head-medium ${style.titHead}`}>3억 3천개의 모수 속, 정밀데이터 타겟팅의 새로운 기준</h1>
          <div className={style.subTxt}>
            <div className={style.logoTxt}>
              <svg width="168" height="37" viewBox="0 0 168 37" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0 0.580784H3.46078C5.02081 0.580784 6.24013 1.45765 6.72785 2.92256L13.5059 23.9328L22.086 0.580784H23.9384L32.6154 23.983L39.345 2.96926C39.831 1.45765 41.0503 0.580784 42.612 0.580784H46.1212L33.9316 36.2695H32.2747L23.0131 12.1357L13.748 36.2695H12.1395L0 0.580784Z"
                  fill="white"
                />
                <path
                  d="M48.8926 0.580784H74.0018V2.57838C74.0018 4.28716 73.0264 5.26088 71.2709 5.26088H54.4997V16.3264H69.8579V18.2289C69.8579 19.9861 68.8842 20.9598 67.127 20.9598H54.4997V31.5877H71.2225C72.9295 31.5877 74.0018 32.7102 74.0018 34.3688V36.2695H48.8926V0.580784Z"
                  fill="white"
                />
                <path
                  d="M90.3073 36.2695V22.717L76.8516 0.580784H81.2411C82.6057 0.580784 83.678 1.21379 84.3612 2.38468L93.0382 17.352L101.667 2.38468C102.352 1.16536 103.424 0.580784 104.887 0.580784H109.176L95.9645 22.717V33.2463C95.9645 35.1972 94.9407 36.2695 92.9898 36.2695H90.3073Z"
                  fill="white"
                />
                <path
                  d="M112.211 0.580784H137.32V2.57838C137.32 4.28716 136.345 5.26088 134.589 5.26088H117.818V16.3264H133.176V18.2289C133.176 19.9861 132.201 20.9598 130.445 20.9598H117.818V31.5877H134.539C136.246 31.5877 137.32 32.7102 137.32 34.3688V36.2695H112.211V0.580784Z"
                  fill="white"
                />
                <path
                  d="M139.918 32.0763L141.136 30.3208C142.063 28.9078 143.477 28.7608 145.037 29.5909C147.815 31.151 151.13 32.2233 154.496 32.2233C159.565 32.2233 162.393 29.9801 162.393 26.566C162.393 22.4221 158.199 21.5936 153.374 20.6182C149.133 19.7897 139.918 18.7676 139.918 10.625C139.918 2.48409 147.376 -0.00296783 153.178 -0.00296783C158.396 -0.00296783 162.492 1.60549 165.856 4.09082L164.636 5.79959C163.709 7.21261 162.248 7.45474 160.736 6.72488C158.199 5.45541 155.715 4.77398 152.886 4.77398C149.911 4.77398 145.525 5.9933 145.525 10.3811C145.525 14.6219 151.57 15.3051 155.52 16.0366C160.785 16.9135 168 18.3283 168 26.3723C168 33.4893 162.54 37.002 154.69 37.002C148.107 37.002 143.671 35.0009 139.918 32.0763Z"
                  fill="white"
                />
              </svg>
            </div>
            <p className="head-bold">타켓문자</p>
          </div>
        </div>
        <motion.div className={style.bottom} variants={container} initial="hidden" animate={controls}>
          {bottomList.map((v, i) => (
            <motion.div key={i} className={style.card} variants={item}>
              <div className={style.cardHead}>
                <img src={v.src} alt={v.title} />
                <p className="title-medium">{v.title}</p>
              </div>
              <p style={{ textAlign: "justify" }}>{v.content}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
