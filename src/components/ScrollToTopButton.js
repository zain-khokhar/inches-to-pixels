'use client';

export default function ScrollToTopButton() {
  const handleClick = (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <a 
      href="#" 
      className="btn-primary inline-block"
      onClick={handleClick}
    >
      Use Converter Now ↑
    </a>
  );
}
