import style from "../styles/module/hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={style.section}>
      <div className={style.bg}></div>
      <div className={`head-medium ${style.txtWrap}`}>
        <div className={style.logo}>
          <img src="/imgs/icons/logo-horizontal.svg" alt="위예스로고" />
        </div>
        <div className={style.txt}>
          {/* <p>
            고객의 성공을 <span>최우선</span>으로
          </p>
          <p>성과 중심의 데이터와 기술로 완성 하는</p>
          <p>
            <span>스마트 마케팅 광고대행사</span> 입니다
          </p> */}
          <p>
            고객의 성공을 <span>최우선</span>으로
            <br />
            성과 중심의 데이터와 기술로 완성하는
            <br />
            <span>스마트 마케팅 광고대행사</span> 입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
