import style from "../styles/qna.module.css";

const checkList = [
  { id: "bulkCheck", title: "대량문자", default: true },
  { id: "targetCheck", title: "타겟문자", default: false },
  { id: "cpaCheck", title: "cpa퍼포먼스 광고", default: false },
  { id: "solutionCheck", title: "솔루션제작", default: false },
];

export default function Qna() {
  return (
    <section id="qna" className={style.section}>
      <h1 className="head-bold">문의하기</h1>
      <div className={style.bottom}>
        <div className={style.qngImg}></div>
        <form action="" className={style.qnaForm}>
          <div className={style.left}>
            <div className={style.inputWrap}>
              <label htmlFor="name" className="body-medium">
                이름
              </label>
              <input type="text" id="name" className="default-input bodyS-medium" placeholder="이름을 입력해주세요." />
            </div>
            <div className={style.inputWrap}>
              <label htmlFor="phone" className="body-medium">
                연락처
              </label>
              <input type="text" id="phone" className="default-input bodyS-medium" placeholder="예) 010-1234-5678" />
            </div>
            <div className={style.radioWrapper}>
              {checkList.map((ck, i) => (
                <div key={i} className="check-wrap">
                  <input type="radio" name="marketing" id={ck.id} defaultChecked={ck.default} />
                  <label htmlFor={ck.id} className="body-medium">
                    {ck.title}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className={style.right}>
            <div className={style.textWrap}>
              <label htmlFor="" className="body-medium">
                문의사항
              </label>
              <textarea name="" id="" className="body-regular"></textarea>
            </div>
            <div className={style.fileWrap}>
              <div className={style.fileUpload}>
                <div className="body-medium">참고자료</div>
                <label htmlFor="file" className="caption-medium">
                  파일첨부
                  {/* <img src="/imgs/icons/ic_plus-lg.svg" alt="파일첨부" /> */}
                </label>
                <input type="file" name="file" id="file" />
              </div>
              <div className={style.uploadList}>
                <p>ddd</p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
