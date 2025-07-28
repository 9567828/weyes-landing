import style from "../styles/module/about.module.css";

const contentList = [
  "단순한 광고 대행이 아닌, 고객의 성장을 함께 고민 합니다.",
  "광고를 노출이 아닌 전략과 성과로 접근합니다.",
  "데이터와 기술을 바탕으로 실질적인 성장을 지원 합니다.",
  "고객의 고민이 멈출때 까지, 끊임없이 움직입니다.",
  "항상 ‘할 수 있다'는 해답 YES를 준비합니다.",
];

export default function About() {
  return (
    <section id="about" className={style.section}>
      <div className={style.bg}></div>
      <div className={style.contentBox}>
        <div className={style.img}>
          <img src="/imgs/section_bg1.svg" alt="회사소개" />
        </div>
        <div className={style.txtWrap}>
          <div className={style.titWrap}>
            <span className="head-medium">
              우리의
              <div>
                <img src="/imgs/icons/logo_w.svg" alt="we" />
                <img src="/imgs/icons/logo_e.svg" alt="we" />
              </div>
              가 당신의
              <div>
                <img src="/imgs/icons/logo_y.svg" alt="yes" />
                <img src="/imgs/icons/logo_e.svg" alt="yes" />
                <img src="/imgs/icons/logo_s.svg" alt="yes" />
              </div>
              로
            </span>
            <p className="title-medium">대표님의 성공, 우리의 대답은 언제나 YES입니다.</p>
          </div>
          <p className="body-bold">WEYES는 ‘We Yes, 우리는 할 수 있다’는 신념에서 출발한 마케팅 파트너 입니다.</p>
          <div className={style.content}>
            {contentList.map((txt, i) => (
              <div key={i}>
                <img src="/imgs/icons/ic_check-square-fill.svg" alt="체크" />
                <p className="body-medium">{txt}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
