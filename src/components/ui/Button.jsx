import { Link } from 'react-router-dom';

export default function Button({ 
  children, 
  to, 
  href, 
  onClick, 
  type = 'button', 
  variant = 'primary', 
  className = '', 
  disabled = false 
}) {
  
  // Base styles that apply to ALL buttons (typography, padding, flex alignment)
  const baseStyles = "group relative inline-flex items-center justify-center overflow-hidden font-sans text-xs md:text-sm font-bold tracking-[0.2em] uppercase px-8 md:px-10 py-4 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

  // Variant styles for different luxury looks across the site
  const variants = {
    // The signature Gold button with the sweeping white fill effect on hover
    primary: "bg-[#c5a059] text-white shadow-[0_0_15px_rgba(197,160,89,0.2)] hover:shadow-[0_0_30px_rgba(197,160,89,0.4)]",
    
    // The dark architectural button with a sweeping gold fill effect
    secondary: "bg-[#1a1a1a] text-white shadow-md",
    
    // Transparent with a white border (perfect for dark image overlays)
    outline: "bg-transparent border border-white text-white hover:bg-white hover:text-[#1a1a1a]",
    
    // Dark outline for white backgrounds
    outlineDark: "bg-transparent border border-[#1a1a1a] text-[#1a1a1a] hover:bg-[#1a1a1a] hover:text-white"
  };

  // Hover Fill Colors based on variant
  const fillColors = {
    primary: "bg-[#1a1a1a]", // Sweeps dark grey
    secondary: "bg-[#c5a059]", // Sweeps gold
    outline: "bg-white", // Sweeps white
    outlineDark: "bg-[#1a1a1a]" // Sweeps dark grey
  };

  const buttonClasses = `${baseStyles} ${variants[variant]} ${className}`;

  // The inner content with the sweeping hover animation
  const InnerContent = () => (
    <>
      <span className={`relative z-10 transition-colors duration-300 ${variant === 'outline' ? 'group-hover:text-[#1a1a1a]' : 'group-hover:text-white'}`}>
        {children}
      </span>
      {/* The animated background fill that slides in from the left */}
      <div className={`absolute inset-0 h-full w-full scale-x-0 ${fillColors[variant]} transition-transform duration-500 ease-out group-hover:scale-x-100 origin-left`}></div>
    </>
  );

  // If a 'to' prop is passed, render a React Router Link
  if (to) {
    return (
      <Link to={to} className={buttonClasses} onClick={onClick}>
        <InnerContent />
      </Link>
    );
  }

  // If an 'href' prop is passed, render a standard anchor tag (for external links)
  if (href) {
    return (
      <a href={href} className={buttonClasses} target="_blank" rel="noopener noreferrer" onClick={onClick}>
        <InnerContent />
      </a>
    );
  }

  // Otherwise, render a standard functional button
  return (
    <button 
      type={type} 
      className={buttonClasses} 
      onClick={onClick}
      disabled={disabled}
    >
      <InnerContent />
    </button>
  );
}