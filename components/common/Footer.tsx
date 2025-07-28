export default function Footer() {
  return (
    <footer>
      <div className="logo">
        <img src="/imgs/icons/logo-vertical-white.svg" alt="위예스 광고회사" />
      </div>
      <div className="right">
        <div className="sns-wrap">
          <a href="">
            <img src="/imgs/icons/ic_instagram.svg" alt="위예스인스타그램" />
          </a>
          <a href="">
            <img src="/imgs/icons/ic_blog.svg" alt="위예스블로그" />
          </a>
        </div>
        <div className="copyright caption-regular">
          <p>© 2025 weyes, All Rights Reserved</p>
          <p className="caption-regular design">
            designed by<a href="">double U studio</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
