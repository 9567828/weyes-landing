import style from "../styles/module/cpamarketing.module.css";

export default function CPAmarketing() {
  return (
    <section id="cpa" className={style.section}>
      <div className={style.bg}></div>
      <div className={style.content}>
        <div className={style.txtWrap}>
          <div className={style.titleWrap}>
            <img src="/imgs/icons/logo-txt.svg" alt="위예스" />
            <p className="head-bold">CPA</p>
          </div>
          <p className="title-bold">ROI로 증명 되는 매출 성장의 핵심</p>
          <p className="body-medium">
            WEYES CPA는 성과가 있을 때만 비용을 지불하는 스마트한 성과형 광고입니다. 데이터 분석과 알고리즘 최적화를 통해 낭비
            없는 예산 집행과 높은 수익률을 만들어냅니다. 전환율을 높이고 매출을 직접적으로 끌어올리는 전략, 이것이 WEYES의
            차별점입니다. 확실한 성과를 원하는 순간, 답은 WEYES CPA입니다.
          </p>
        </div>
        <div className={style.imgWrap}>
          <img src="/imgs/section_img.svg" alt="위예스 cpa 마케팅" />
        </div>
      </div>
    </section>
  );
}
