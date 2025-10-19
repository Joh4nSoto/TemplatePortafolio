// app/components/Header.tsx
import { Link } from "react-router";
import { useState } from "react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="container">
        <div className="nav-container">
          {/* Logo */}
          <Link to="/" className="logo">
            <h1>MiPortafolio</h1>
          </Link>

          {/* Menú Desktop */}
          <nav className="desktop-nav">
            <DropdownMenu title="Proyectos" items={[
              { name: "Proyecto 1", path: "/projects/proyecto-1" },
              { name: "Proyecto 2", path: "/projects/proyecto-2" },
              { name: "Proyecto 3", path: "/projects/proyecto-3" }
            ]} />
            <DropdownMenu title="Experiencia" items={[
              { name: "Empresa A", path: "/experience" },
              { name: "Empresa B", path: "/experience" }
            ]} />
            <Link to="/about" className="nav-link">Acerca de mí</Link>
          </nav>

          {/* Menú Mobile */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            ☰
          </button>

          {isMenuOpen && (
            <nav className="mobile-nav">
              <Link to="/projects" className="nav-link">Proyectos</Link>
              <Link to="/experience" className="nav-link">Experiencia</Link>
              <Link to="/about" className="nav-link">Acerca de mí</Link>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}

function DropdownMenu({ title, items }: { title: string; items: { name: string; path: string }[] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="dropdown">
      <button 
        className="dropdown-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        {title} <span className={`arrow ${isOpen ? 'open' : ''}`}>▼</span>
      </button>
      {isOpen && (
        <div className="dropdown-menu">
          {items.map((item, index) => (
            <Link 
              key={index} 
              to={item.path} 
              className="dropdown-item"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}