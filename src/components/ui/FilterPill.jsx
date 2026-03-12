export default function FilterPill({
  label,
  isActive = false,
  onClick,
  count
}) {
  return (
    <button
      onClick={onClick}
      className={`group relative flex items-center justify-between gap-3 px-6 py-2.5 overflow-hidden transition-all duration-300 border ${
        isActive
          ? 'border-[#c5a059] text-white shadow-[0_4px_15px_rgba(197,160,89,0.3)]'
          : 'border-gray-200 text-gray-500 hover:border-[#c5a059] hover:text-[#1a1a1a]'
      }`}
    >
      {/* Animated Background Fill 
        - Active state: Fully expanded gold background
        - Hover state: Soft beige sweeps in from the left
      */}
      <div
        className={`absolute inset-0 w-full h-full transition-transform duration-500 ease-out origin-left ${
          isActive 
            ? 'scale-x-100 bg-[#c5a059]' 
            : 'scale-x-0 bg-[#f9f5ed] group-hover:scale-x-100'
        }`}
      ></div>

      {/* Filter Label Text */}
      <span className={`relative z-10 font-sans text-xs md:text-sm font-bold tracking-[0.1em] uppercase transition-colors duration-300 ${
        isActive ? 'text-white' : 'group-hover:text-[#c5a059]'
      }`}>
        {label}
      </span>

      {/* Optional Item Count (e.g., "(2)")
        Matches the sidebar layout seen in your video 
      */}
      {count !== undefined && (
        <span className={`relative z-10 font-sans text-xs transition-colors duration-300 ${
          isActive ? 'text-white/80' : 'text-gray-400 group-hover:text-[#c5a059]'
        }`}>
          ({count})
        </span>
      )}
    </button>
  );
}