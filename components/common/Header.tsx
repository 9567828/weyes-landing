export default function Header() {
  return (
    <header>
      <nav>
        <div className="logo-wrap">
          <img src="/imgs/icons/logo-vertical.svg" alt="로고" />
        </div>
        <ul className="body-medium">
          <li>
            <a href="#about">회사소개</a>
          </li>
          <li>
            <a href="#bulk">대량문자</a>
          </li>
          <li>
            <a href="#target">타겟문자</a>
          </li>
          <li>
            <a href="#cpa">CPA</a>
          </li>
        </ul>
        <a href="" className="qna-btn body-medium">
          문의하기
        </a>
      </nav>
    </header>
  );
}
