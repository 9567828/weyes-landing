"use client";

import { useScroll } from "@/hooks/useScroll";
import { useState } from "react";
import { motion } from "framer-motion";
import PrimaryBtn from "./PrimaryBtn";

const menuList = [
  { href: "#about", name: "회사소개" },
  { href: "#bulk", name: "대량/타겟문자" },
  // { href: "#target", name: "타겟문자" },
  { href: "#cpa", name: "CPA" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { y } = useScroll();

  const handleOpenSide = (condition: string) => {
    if (condition === "open") {
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  return (
    <>
      <header className={y >= 890 ? "white" : undefined}>
        <nav>
          <button className="tab-menu" onClick={() => handleOpenSide("open")}>
            <img src="imgs/icons/ic_Menu.svg" alt="메뉴버튼" />
          </button>
          <div className="logo-wrap">
            <a href="#hero">
              <img src="/imgs/icons/logo-vertical.svg" alt="로고" />
            </a>
          </div>
          <ul className="body-medium web-menu">
            {menuList.map((menu, i) => (
              <li key={i}>
                <a href={menu.href}>{menu.name}</a>
              </li>
            ))}
          </ul>
          <PrimaryBtn href="#qna" className="qna-btn mobile" label="문의하기" />
        </nav>
      </header>
      <motion.aside
        className="lnb-container"
        initial={{ visibility: "hidden" }}
        animate={{ visibility: isOpen ? "visible" : "hidden" }}
      >
        <div className="lnb-bg" onClick={() => handleOpenSide("close")}></div>
        <motion.div
          className="lnb-wrap"
          initial={{ transform: "translateX(-250px)" }}
          animate={{ transform: isOpen ? "translateX(0)" : "translateX(-250px)" }}
        >
          <div className="lnb-head">
            <a href="#hero" className="logo-img">
              <img src="/imgs/icons/logo-symbol.svg" alt="위예스로고" />
            </a>
            <button onClick={() => handleOpenSide("close")}>
              <img src="/imgs/icons/ic_Close_lnb.svg" alt="메뉴닫기" />
            </button>
          </div>
          <ul>
            {menuList.map((menu, i) => (
              <li key={i} className="menu-list">
                <a href={menu.href} className="body-medium">
                  {menu.name}
                </a>
              </li>
            ))}
          </ul>
          <PrimaryBtn href="#qna" className="qna-btn" label="문의하기" target="" />
        </motion.div>
      </motion.aside>
    </>
  );
}
