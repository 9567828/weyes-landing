import style from "../styles/module/bulksms.module.css";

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

export default function BulkSMS() {
  return (
    <section id="bulk" className={style.section}>
      <div className={`head-medium ${style.tit}`}>
        <p>쉽고 빠르게! 가장 효과적인 마케팅 대량문자</p>
        <div className={style.titSecond}>
          <div className={style.logoWrap}>
            <img src="/imgs/icons/logo-w-small.svg" alt="weyes" />
            <img src="/imgs/icons/logo-e-small.svg" alt="weyes" />
            <img src="/imgs/icons/logo-y-small.svg" alt="weyes" />
            <img src="/imgs/icons/logo-e-small.svg" alt="weyes" />
            <img src="/imgs/icons/logo-s-small.svg" alt="weyes" />
          </div>
          <p>가 함께합니다.</p>
        </div>
      </div>
      <div className={style.cardWrap}>
        {cardList.map((c, i) => (
          <div key={i} className={style.card}>
            <div className={style.iconWrap} style={{ backgroundColor: `${c.bgColor}` }}>
              <img src={c.src} alt="대량문자" />
            </div>
            <div className={style.txtWrap}>
              <p className={`title-bold ${style.subTit}`}>{c.tit}</p>
              <p className="body-medium">{c.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
