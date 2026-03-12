export default function Input({
  id,
  type = 'text',
  label,
  subLabel,
  required = false,
  multiline = false,
  className = '',
  rows = 4,
  ...rest
}) {
  // The core styling shared between both standard inputs and textareas
  const baseInputStyles = "w-full bg-transparent border-b border-gray-300 py-2 focus:outline-none focus:border-transparent transition-colors text-sm font-sans text-gray-700 peer resize-none";

  return (
    <div className={`flex flex-col relative group ${className}`}>
      
      {/* Optional Top Label (e.g., "Email *") */}
      {label && (
        <label htmlFor={id} className="block text-sm font-serif font-bold text-[#1a1a1a] mb-2">
          {label} {required && <span className="text-[#c5a059]">*</span>}
        </label>
      )}

      <div className="relative">
        {/* Intelligently switch between textarea and standard input */}
        {multiline ? (
          <textarea
            id={id}
            required={required}
            rows={rows}
            className={baseInputStyles}
            {...rest}
          />
        ) : (
          <input
            type={type}
            id={id}
            required={required}
            className={baseInputStyles}
            {...rest}
          />
        )}

        {/* The Magic: Animated Gold Bottom Border that expands on focus */}
        <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#c5a059] transition-all duration-500 ease-out peer-focus:w-full"></div>
      </div>

      {/* Optional Bottom Sub-Label (e.g., "First", "Last") */}
      {subLabel && (
        <label 
          htmlFor={id} 
          className="text-xs text-gray-400 mt-2 font-sans transition-colors duration-300 peer-focus:text-[#c5a059]"
        >
          {subLabel}
        </label>
      )}

    </div>
  );
}