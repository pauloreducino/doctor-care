"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

type NavLink = {
  href: string;
  label: string;
};

export function Header() {
  const navLinks: NavLink[] = [
    { href: "#inicio", label: "Início" },
    { href: "#sobre", label: "Sobre" },
    { href: "#servicos", label: "Serviços" },
    { href: "#depoimentos", label: "Depoimentos" },
  ];

  const [activeLink, setActiveLink] = useState("Início");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navItemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [indicatorStyle, setIndicatorStyle] = useState({});

  useEffect(() => {
    const updateIndicator = () => {
      const activeIndex = navLinks.findIndex(
        (link) => link.label === activeLink
      );
      const activeItemNode = navItemRefs.current[activeIndex];

      if (activeItemNode) {
        const { offsetLeft, offsetWidth } = activeItemNode;
        setIndicatorStyle({
          left: `${offsetLeft}px`,
          width: `${offsetWidth}px`,
        });
      }
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeLink, navLinks]);

  return (
    <header className="bg-[#DCE9E2] w-full py-4">
      <div className="w-full max-w-[1121px] px-4 mx-auto">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-[#00856F]">
            Doctor<span className="font-normal">Care</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:block relative">
            <ul className="flex items-center gap-8">
              {navLinks.map((link, index) => (
                <li
                  key={link.href}
                  ref={(el) => (navItemRefs.current[index] = el)}
                >
                  <button
                    onClick={() => setActiveLink(link.label)}
                    className={`pb-2 transition-colors duration-300 ${
                      activeLink === link.label
                        ? "font-bold text-[#00856F]"
                        : "text-gray-600 hover:text-[#00856F]"
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
            <div
              className="absolute bottom-[-10px] h-1 bg-[#00856F] rounded-full transition-all duration-300 ease-in-out"
              style={indicatorStyle}
            />
          </nav>

          {/* Desktop CTA */}
          <a
            href="#"
            className="hidden md:inline-block text-[#00856F] font-bold py-2 px-6 rounded-full border-2 border-[#00856F] hover:bg-[#00856F] hover:text-white transition-colors duration-300"
          >
            AGENDAR CONSULTA
          </a>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="md:hidden text-white bg-[#00856F] p-2 rounded"
            aria-label="Abrir menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* Mobile menu overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#00856F] text-white flex flex-col justify-start items-center pt-6 px-6">
          {/* Top Row: Logo + Close */}
          <div className="w-full flex justify-between items-center mb-10">
            <span className="text-2xl font-bold">
              Doctor<span className="font-normal">Care</span>
            </span>
            <button
              onClick={() => setIsMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={28} />
            </button>
          </div>

          {/* Nav Links */}
          <ul className="flex flex-col gap-6 text-lg font-bold items-center mb-10">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={() => setIsMenuOpen(false)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <a
            href="#"
            className="bg-white text-[#00856F] font-bold py-3 px-6 rounded-full mb-10"
          >
            AGENDE SUA CONSULTA
          </a>

          {/* Social icons (placeholders - substitua com ícones reais) */}
          <div className="flex gap-6 items-center">
            <InstagramIcon />
            <FacebookIcon />
            <YoutubeIcon />
          </div>
        </div>
      )}
    </header>
  );
}

// Substitua por ícones reais ou imports do Lucide
const InstagramIcon = () => (
  <svg width="20" height="20" fill="none" stroke="white" strokeWidth="1.5">
    <rect x="3" y="3" width="14" height="14" rx="4" />
    <circle cx="10" cy="10" r="3" />
  </svg>
);

const FacebookIcon = () => (
  <svg width="20" height="20" fill="none" stroke="white" strokeWidth="1.5">
    <path d="M13 7h-2a1 1 0 0 0-1 1v2H9v2h1v4h2v-4h1.5l.5-2H12V8h1V7z" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="20" height="20" fill="none" stroke="white" strokeWidth="1.5">
    <rect x="3" y="6" width="14" height="8" rx="2" />
    <polygon points="9,8 13,10 9,12" fill="white" />
  </svg>
);
