"use client";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";
import style from "../styles/module/qna.module.css";
import PrivateTerms from "./PrivateTerms";
import useMediaQuery from "@/utils/useMediaQuery";

interface IQna {
  qnaRef: any;
}

const checkList = [
  { id: "bulkCheckd", title: "대량문자", default: true },
  { id: "targetCheckd", title: "타겟문자", default: false },
  { id: "cpaCheckd", title: "cpa퍼포먼스 광고", default: false },
  { id: "solutionCheckd", title: "솔루션제작", default: false },
];

type MarketingId = (typeof checkList)[number]["id"];

const emailRegex = /^[a-zA-Z0-9+-\_.]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/;

export default function Qna({ qnaRef }: IQna) {
  const [isTermsOpen, setIsTermsOpen] = useState(false);
  const [name, setName] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [isEmail, setIsEmail] = useState(false);
  const [phone, setPhone] = useState("");
  const [isAgreed, setisAgreed] = useState(false);
  const [isRadioValue, setIsRadioValue] = useState("");
  const [selectedId, setSelectedId] = useState<MarketingId>(
    (checkList.find((c) => c.default)?.id as MarketingId) ?? "bulkCheckd"
  );
  const [files, setFiles] = useState<File[]>([]);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const isMobile = useMediaQuery("(max-width: 960px)");

  const handleTermsOpen = () => {
    setIsTermsOpen(true);
  };

  const handleTermsClose = () => {
    setIsTermsOpen(false);
  };

  const onChangeName = (e: ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const onChangeEmail = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setEmailValue(value);
    if (emailRegex.test(value)) {
      setIsEmail(true);
    } else {
      setIsEmail(false);
    }
  };

  const onChangePhone = (e: ChangeEvent<HTMLInputElement>) => {
    setPhone((e.target.value = e.target.value.replace(/[^0-9]/g, "").replace(/^(\d{2,3})(\d{3,4})(\d{4})$/, `$1-$2-$3`)));
  };

  const onChangeChecked = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) {
      setisAgreed(true);
    } else {
      setisAgreed(false);
    }
  };

  const onChangeRadio = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value as MarketingId;
    setSelectedId(value);
    const found = checkList.find((r) => r.id === value);
    setIsRadioValue(found ? found.title : "");
  };

  useEffect(() => {
    const init = checkList.find((c) => c.id === selectedId);
    if (init) setIsRadioValue(init.title);
  }, []);

  const onChangeText = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(e.target.value);
  };

  const MAX_FILE_SIZE_MB = 5;
  const MAX_TOTAL_FILES = 3;

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length === 0) return;

    if (selectedFiles.length > MAX_TOTAL_FILES) {
      alert("최대 3개까지 첨부할 수 있어요.");
      return;
    }

    const tooBig = selectedFiles.some((file) => file.size > MAX_FILE_SIZE_MB * 1024 * 1024);
    if (tooBig) {
      alert("각 파일은 최대 5MB까지만 업로드할 수 있어요.");
      return;
    }

    setFiles((prev) => {
      const currentFiles = prev || [];
      const combined = [...currentFiles, ...selectedFiles];

      if (combined.length > MAX_TOTAL_FILES) {
        alert("최대 3개까지 첨부할 수 있어요.");
        return currentFiles;
      }

      return combined;
    });

    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => prev?.filter((_, i) => i !== index) || []);
  };

  const convertFilesToBase64 = (files: File[]) => {
    const promises = files.map(
      (file) =>
        new Promise<{ filename: string; content: string; mimetype: string }>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => {
            const base64 = (reader.result as string).split(",")[1];
            resolve({
              filename: file.name,
              content: base64,
              mimetype: file.type,
            });
          };
          reader.onerror = reject;
          reader.readAsDataURL(file);
        })
    );
    return Promise.all(promises);
  };

  useEffect(() => {
    if (isTermsOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.removeProperty("overflow");
    }
  }, [isTermsOpen]);

  // 파일의 확장자
  const getFileExtension = (fileName: string): string => {
    const parts = fileName.split(".");
    return parts.length > 1 ? `.${parts.pop()}` : "";
  };

  // 확장자 없는 파일명
  const getFileNameWithoutExtension = (fileName: string): string => {
    const parts = fileName.split(".");
    if (parts.length > 1) {
      parts.pop();
    }
    return parts.join(".");
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (name === "") {
      alert("이름을 입력해주세요");
      return;
    }

    if (emailValue === "") {
      alert("메일을 입력해 주세요");
      return;
    }

    if (phone === "") {
      alert("전화번호를 입력해 주세요");
      return;
    }

    if (isRadioValue === "") {
      alert("문의하실 광고유형을 선택해 주세요");
      return;
    }

    if (message === "") {
      alert("문의 내용을 입력해 주세요");
      return;
    }

    if (!isAgreed) {
      alert("개인정보방침에 동의해 주세요");
      return;
    }

    const attachments = await convertFilesToBase64(files);

    const res = await fetch("/api/send-email", {
      method: "POST",
      body: JSON.stringify({ name, emailValue, phone, isRadioValue, message, attachments }),
      headers: { "Content-Type": "application/json" },
    });

    const result = await res.json();
    if (result.message) {
      alert("메일 발송에 성공했습니다. 확인 후 답변 드리겠습니다.");
      setMessage("");
      setName("");
      setPhone("");
      setEmailValue("");
      setIsRadioValue("");
      setFiles([]);
      setisAgreed(false);
    } else {
      alert("메일 발송에 실패 했습니다. 다시 시도해 주세요");
      console.error(result.error);
    }

    setStatus(result.message);
  };

  return (
    <section id="qna" className={style.section} ref={qnaRef}>
      <h1 className={`head-bold ${style.qnaTit}`}>문의하기</h1>
      <form action="" className={style.qnaForm} onSubmit={handleSubmit} encType="multipart/form-data">
        <div className={style.qnaBox}>
          <div className={style.userInfo}>
            <div className={style.inputWrap}>
              <label htmlFor="inputName" className="body-medium">
                이름<span>*</span>
              </label>
              <input
                type="text"
                id="inputName"
                className="default-input bodyS-medium"
                placeholder="이름을 입력해 주세요."
                autoComplete="off"
                onChange={onChangeName}
                value={name}
              />
            </div>
            <div className={style.inputWrap}>
              <label htmlFor="phone" className="body-medium">
                연락처<span>*</span>
              </label>
              <input
                type="tel"
                id="phone"
                className="default-input bodyS-medium"
                placeholder="예) 010-1234-5678"
                autoComplete="off"
                maxLength={13}
                onChange={onChangePhone}
                value={phone}
              />
            </div>
          </div>
          <div className="inputWrapper">
            <div className={style.inputWrap}>
              <label htmlFor="email" className="body-medium">
                이메일<span>*</span>
              </label>
              <input
                type="text"
                id="email"
                className="default-input bodyS-medium"
                placeholder="이메일을 입력해 주세요."
                autoComplete="off"
                onChange={onChangeEmail}
                value={emailValue}
              />
            </div>
            {emailValue && !isEmail ? <div className="error">유효하지 않은 이메일 입니다.</div> : null}
          </div>
          <div className={style.radioWrapper}>
            {checkList.map((ck, i) => (
              <div key={i} className="radio-wrap">
                <input
                  type="radio"
                  name="marketing"
                  id={ck.id}
                  value={ck.id}
                  checked={selectedId === ck.id}
                  onChange={onChangeRadio}
                  autoComplete="off"
                />
                <label htmlFor={ck.id} className="body-medium">
                  {ck.title}
                </label>
              </div>
            ))}
          </div>
          <div className={style.textWrap}>
            <label htmlFor="qnaContent" className="body-medium">
              문의사항<span>*</span>
            </label>
            <textarea name="qnaContent" id="qnaContent" className="body-regular" onChange={onChangeText} value={message} />
          </div>
          <div className={style.fileWrap}>
            <div className={style.fileUpload}>
              <div className="body-medium">참고자료</div>
              <label htmlFor="file" className="caption-medium">
                파일첨부
              </label>
              <p className="caption-regular">(최대3개 / 각 파일 5MB 까지)</p>
              <input type="file" name="file" id="file" onChange={handleFileChange} multiple key={files.length} />
            </div>
            <div className={style.uploadList}>
              {files.map((f, i) => (
                <div key={i} className={style.file}>
                  <div>
                    <p className={style.eclips}>{getFileNameWithoutExtension(f.name)}</p>
                    <p>{getFileExtension(f.name)}</p>
                  </div>
                  <button type="button" onClick={() => handleRemoveFile(i)}>
                    <img src="/imgs/icons/ic_trash3-fill.svg" alt="첨부삭제" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className={style.btnWrap}>
          <div className={style.inputWrap}>
            <input
              type="checkbox"
              name="agreeTerms"
              id="agreeTerms"
              onChange={onChangeChecked}
              checked={isAgreed}
              autoComplete="off"
            />
            <div className={style.labelWrap}>
              <label htmlFor="agreeTerms" className={isMobile ? "captionL-medium" : "body-medium"}>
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
      {isTermsOpen ? <PrivateTerms onClick={handleTermsClose} /> : null}
    </section>
  );
}
