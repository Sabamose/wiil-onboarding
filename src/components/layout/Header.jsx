import LanguageToggle from '../common/LanguageToggle';

export default function Header({ title, breadcrumb, onMenuClick }) {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-btn" onClick={onMenuClick} aria-label="Menu">
          ☰
        </button>
        <div>
          {breadcrumb && <div className="header-breadcrumb">{breadcrumb}</div>}
          <h1 className="header-title">{title}</h1>
        </div>
      </div>
      <div className="header-right">
        <LanguageToggle />
      </div>
    </header>
  );
}
