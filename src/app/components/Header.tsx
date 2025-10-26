"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="section-header" className="header-section">
      <header className="main-header">
        <div className="container header-container">
          <Link href="/" className="logo">
            <div className="logo-images">
              <Image
                src="/images/Group 45.png"
                alt="Brocado Logo Text"
                className="logo-text"
                width={100}
                height={30}
              />
            </div>
          </Link>

          {/* NAV ÚNICO */}
          <nav className={`main-nav ${menuOpen ? "open" : ""}`}>
            <ul>
              <li><Link href="#section-hero" onClick={() => setMenuOpen(false)}>Início</Link></li>
              <li><Link href="#section-why-us" onClick={() => setMenuOpen(false)}>Sobre nós</Link></li>
              <li><Link href="#section-customers" onClick={() => setMenuOpen(false)}>Clientes</Link></li>
              <li><Link href="#section-drivers" onClick={() => setMenuOpen(false)}>Entregadores</Link></li>
              <li className="mobile-only">
                <Link href="/" className="btn-login" onClick={() => setMenuOpen(false)}>Entrar</Link>
              </li>
            </ul>
          </nav>

          {/* Botão login desktop */}
          <Link href="/" className="btn-login desktop-only">Entrar</Link>

          {/* BOTÃO HAMBURGUER */}
          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Abrir menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* OVERLAY */}
        <div
          className={`overlay ${menuOpen ? "show" : ""}`}
          onClick={() => setMenuOpen(false)}
        ></div>
      </header>
    </section>
  );
}
