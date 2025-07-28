"use client";

import { useEffect, useState } from "react";
import style from "../styles/module/qna.module.css";
import PrivateTerms from "./PrivateTerms";

const checkList = [
  { id: "bulkCheck", title: "대량문자", default: true },
  { id: "targetCheck", title: "타겟문자", default: false },
  { id: "cpaCheck", title: "cpa퍼포먼스 광고", default: false },
  { id: "solutionCheck", title: "솔루션제작", default: false },
];

export default function Qna() {
  const [isTermsOpen, setIsTermsOpen] = useState(false);

  const handleTermsOpen = () => {
    setIsTermsOpen(true);
  };

  const handleTermsClose = () => {
    setIsTermsOpen(false);
  };

  useEffect(() => {
    if (isTermsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.removeProperty("overflow");
    }
  }, [isTermsOpen]);

  return (
    <section id="qna" className={style.section}>
      <h1 className={`head-bold ${style.qnaTit}`}>문의하기</h1>
      <form action="" className={style.qnaForm}>
        <div className={style.qnaBox}>
          <div className={style.inputWrap}>
            <label htmlFor="name" className="body-medium">
              이름
            </label>
            <input type="text" id="name" className="default-input bodyS-medium" placeholder="이름을 입력해 주세요." />
          </div>
          <div className={style.inputWrap}>
            <label htmlFor="phone" className="body-medium">
              연락처
            </label>
            <input type="text" id="phone" className="default-input bodyS-medium" placeholder="예) 010-1234-5678" />
          </div>
          <div className={style.inputWrap}>
            <label htmlFor="email" className="body-medium">
              이메일
            </label>
            <input type="text" id="email" className="default-input bodyS-medium" placeholder="이메일을 입력해 주세요." />
          </div>
          <div className={style.radioWrapper}>
            {checkList.map((ck, i) => (
              <div key={i} className="radio-wrap">
                <input type="radio" name="marketing" id={ck.id} defaultChecked={ck.default} />
                <label htmlFor={ck.id} className="body-medium">
                  {ck.title}
                </label>
              </div>
            ))}
          </div>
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
              </label>
              <input type="file" name="file" id="file" />
            </div>
            <div className={style.uploadList}>
              <p>ddd</p>
            </div>
          </div>
        </div>
        <div className={style.btnWrap}>
          <div className={style.inputWrap}>
            <input type="checkbox" name="agreeTerms" id="agreeTerms" />
            <div className={style.labelWrap}>
              <label htmlFor="agreeTerms" className="body-medium">
                개인정보 수집 및 이용에 동의합니다.
              </label>
              <div onClick={handleTermsOpen}>
                <img src="/imgs/icons/ic_caret-right-fill.svg" alt="개인정보동의약관버튼" />
              </div>
            </div>
          </div>
          <button type="submit" className={`body-medium ${style.submitBtn}`}>
            문의신청하기
          </button>
        </div>
      </form>
      {/* <div className={style.bottom}>
        <div className={style.qngImg}></div>
      </div> */}
      {isTermsOpen ? <PrivateTerms onClick={handleTermsClose} /> : null}
    </section>
  );
}
