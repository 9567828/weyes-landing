import style from "../styles/module/privateterms.module.css";

interface IButton {
  onClick: () => void;
}

export default function PrivateTerms({ onClick }: IButton) {
  return (
    <div className={style.termsContainer}>
      <div className={style.termsBox}>
        <div className={style.head}>
          <h1 className="title-medium">개인정보처리방침</h1>
          <button onClick={onClick}>
            <img src="/imgs/icons/ic_close.svg" alt="약관닫기" />
          </button>
        </div>
        <div className={style.termsInner}>
          <div className={style.termsHead}>
            <h1 className="body-bold">[개인정보 수집 및 이용 동의]</h1>
            <p className="body-regular">
              WEYES(이하 ‘회사’라 한다)는 「개인정보 보호법」 제30조에 따라 고객의 개인정보를 보호하고, 관련 민원을 신속하고
              원활하게 처리하기 위해 다음과 같이 개인정보 처리방침을 수립·공개합니다.
            </p>
          </div>
          <div className={style.article}>
            <div className={style.contentTop}>
              <h1 className={style.title}>제1조 (개인정보의 처리 목적)</h1>
              <p>회사는 다음의 목적을 위해 개인정보를 처리합니다.</p>
            </div>
            <div className={style.info}>
              <p>서비스 제공 및 상담: 광고·마케팅 서비스 제공, 고객 문의 응대, 계약 체결 및 관리</p>
              <p>대량문자/타겟문자 발송: 문자 발송을 위한 전화번호·이름 관리</p>
              <p>CPA 광고 관리: 광고 성과 확인 및 최적화</p>
              <p>고객 관리 및 통계 분석: 광고 효율성 분석, 고객 맞춤형 서비스 제공</p>
            </div>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제2조 (개인정보의 처리 및 보유기간)</h1>
            <p>
              원칙적으로 개인정보는 수집·이용 목적이 달성될 때까지 보유 후 지체 없이 파기합니다. 단, 관계 법령(상법, 전자상거래법
              등)에 따라 거래 관련 기록(계약 및 결제 기록)은 최대 5년간 보관할 수 있습니다.
            </p>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제3조 (처리하는 개인정보 항목)</h1>
            <div className={style.info}>
              <p>필수항목: 이름, 휴대전화번호, 이메일, 회사명, 상담·문의 내용</p>
              <p>선택항목: 광고 선호 채널, 서비스 이용 이력</p>
              <p>자동수집항목: IP 주소, 쿠키, 접속 로그, 광고 반응 데이터</p>
            </div>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제4조 (개인정보의 파기)</h1>
            <p>
              보유기간이 만료되거나 처리 목적이 달성된 경우, 즉시 해당 정보를 안전한 방법으로 파기합니다. 전자 파일은 복구할 수
              없는 기술적 방법을 사용하며, 종이 문서는 분쇄 또는 소각을 통해 파기합니다.
            </p>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제5조 (개인정보의 제3자 제공)</h1>
            <p>
              회사는 원칙적으로 개인정보를 제3자에게 제공하지 않습니다. 다만, 광고 집행을 위해 통신사/카드사 빅데이터 연계가
              필요한 경우, 별도의 동의 절차를 거쳐 제한적으로 제공할 수 있습니다.
            </p>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제6조 (이용자 권리)</h1>
            <p>
              정보 주체는 언제든지 회사에 대해 다음과 같은 권리를 행사할 수 있습니다. 개인정보 열람 및 수정 요청 삭제 및 처리정지
              요청 동의 철회 요청 회사는 요청 시 7일 이내에 처리 결과를 안내합니다.
            </p>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제7조 (개인정보 보호책임자 및 담당부서)</h1>
            <div className={style.info}>
              <p>개인정보 보호책임자: WEYES 관리팀</p>
              <p>연락처: 070-4580-5528 / [weyesinc@naver.com](mailto:weyesinc@naver.com)</p>
              <p>담당부서: 고객지원팀</p>
            </div>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제8조 (권익침해 구제방법)</h1>
            <div className={style.info}>
              <p>개인정보 침해 관련 문의는 아래 기관을 통해 도움을 받을 수 있습니다.</p>
              <p>개인정보 침해신고센터 (118)</p>
              <p>개인정보 분쟁조정위원회 (1833-6972)</p>
              <p>경찰청 사이버안전국 (182)</p>
            </div>
          </div>
          <div className={style.article}>
            <h1 className={style.title}>제9조 (개인정보 처리방침 변경)</h1>
            <p>본 방침은 2025년 7월 22일부터 적용되며, 법령 개정 또는 서비스 변경 시 즉시 개정·공지됩니다.</p>
          </div>
        </div>
        <div className={style.termsFooter}></div>
      </div>
    </div>
  );
}
