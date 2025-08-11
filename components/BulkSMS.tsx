"use client";

import { useAnimation, Variants } from "motion/react";
import style from "../styles/module/bulksms.module.css";
import { useInView } from "react-intersection-observer";
import { useEffect } from "react";
import { motion } from "framer-motion";
import PrimaryBtn from "./common/PrimaryBtn";

const cardList = [
  {
    src: "/imgs/icons/ic_magic.svg",
    bgColor: "#FFD3DA",
    tit: "직관적인 사용법",
    content: "복잡한 설정 없이 누구나 쉽게 보낼 수 있어요.",
  },
  {
    src: "/imgs/icons/ic_rocket.svg",
    bgColor: "#FFF6D3",
    tit: "빠르고 안정적인 발송",
    content: "원하는 시간에 수백, 수천 명에게 동시에 도달.",
  },
  {
    src: "/imgs/icons/ic_crosshair.svg",
    bgColor: "#E3E3FA",
    tit: "최적의 도달률",
    content: "안정적인 메시지 전송으로 높은 반응률 달성",
  },
  {
    src: "/imgs/icons/ic_coin.svg",
    bgColor: "#E4FFEE",
    tit: "비용 down 성과는 up",
    content: "효율적인 비용 으로 매출 상승 까지 노려 보세요.",
  },
];

const textVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.5, // 자식 사이 간격
      delayChildren: 0.3, // 첫 시작 지연
    },
  },
};

const item = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export default function BulkSMS() {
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
    <section id="bulk" className={style.section} ref={ref}>
      <div className={style.inner}>
        <div className={`head-medium ${style.tit}`}>
          <p>쉽고 빠르게! 가장 효과적인 마케팅 대량문자</p>
          <div className={style.titSecond}>
            <div className={style.logoWrap}>
              <svg width="61" height="47" viewBox="0 0 61 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0.515625 0.39436H4.99923C7.01707 0.39436 8.59596 1.52982 9.22752 3.42449L18.0044 30.6329L29.1148 0.39436H31.5134L42.7493 30.6979L51.4634 3.48719C52.0927 1.52982 53.6716 0.39436 55.6939 0.39436H60.238L44.4558 46.6055H42.3081L30.3152 15.3546L18.3179 46.6055H16.2373L0.515625 0.39436Z"
                  fill="#303B68"
                />
              </svg>
              <svg width="33" height="47" viewBox="0 0 33 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0.238281 0.39436H32.7522V2.98105C32.7522 5.19374 31.4869 6.45461 29.2137 6.45461H7.4967V20.7833H27.384V23.2468C27.384 25.52 26.1231 26.7831 23.85 26.7831H7.4967V40.5452H29.151C31.3615 40.5452 32.7522 41.9987 32.7522 44.1442V46.6055H0.238281V0.39436Z"
                  fill="#303B68"
                />
              </svg>
              <svg width="43" height="48" viewBox="0 0 43 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M18.1757 47.0488V29.4996L0.751953 0.837719H6.43372C8.20073 0.837719 9.58926 1.65516 10.4739 3.17358L21.7098 22.5547L32.8829 3.17358C33.7698 1.59469 35.1583 0.837719 37.053 0.837719H42.6071L25.4991 29.4996V43.1341C25.4991 45.6625 24.1733 47.0488 21.6471 47.0488H18.1757Z"
                  fill="#303B68"
                />
              </svg>
              <svg width="33" height="47" viewBox="0 0 33 47" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0.238281 0.39436H32.7522V2.98105C32.7522 5.19374 31.4869 6.45461 29.2137 6.45461H7.4967V20.7833H27.384V23.2468C27.384 25.52 26.1231 26.7831 23.85 26.7831H7.4967V40.5452H29.151C31.3615 40.5452 32.7522 41.9987 32.7522 44.1442V46.6055H0.238281V0.39436Z"
                  fill="#303B68"
                />
              </svg>
              <svg width="37" height="49" viewBox="0 0 37 49" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M0.121094 42.0827L1.69774 39.8073C2.89815 37.9776 4.73011 37.7894 6.7502 38.8644C10.3469 40.8823 14.6402 42.2708 18.9984 42.2708C25.5625 42.2708 29.2242 39.3683 29.2242 34.9474C29.2242 29.5814 23.7933 28.5064 17.5449 27.2456C12.0535 26.1728 0.121094 24.847 0.121094 14.3032C0.121094 3.76377 9.77808 0.54105 17.2918 0.54105C24.0486 0.54105 29.3518 2.62384 33.7078 5.84433L32.1289 8.05701C30.9307 9.88674 29.0361 10.2003 27.0787 9.25294C23.7933 7.61134 20.5772 6.72895 16.9133 6.72895C13.0613 6.72895 7.38175 8.30785 7.38175 13.9896C7.38175 19.481 15.209 20.3656 20.3242 21.313C27.1414 22.4484 36.4848 24.2804 36.4848 34.6966C36.4848 43.9124 29.4146 48.4609 19.2492 48.4609C10.7254 48.4609 4.98318 45.8698 0.121094 42.0827Z"
                  fill="#303B68"
                />
              </svg>
            </div>
            <p>가 함께합니다.</p>
          </div>
          <PrimaryBtn href="https://happysms.co.kr/" label="지금시작하기" isBlank={true} target="_blank" />
        </div>
        <motion.div className={style.cardWrap} initial="hidden" animate={controls} variants={textVariants}>
          {cardList.map((c, i) => (
            <motion.div key={i} variants={item} className={style.card}>
              <div className={style.iconWrap} style={{ backgroundColor: `${c.bgColor}` }}>
                <img src={c.src} alt="대량문자" />
              </div>
              <div className={style.txtWrap}>
                <p className={`title-bold ${style.subTit}`}>{c.tit}</p>
                <p className="body-medium">{c.content}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
