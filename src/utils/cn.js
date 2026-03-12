/**
 * RRM Marble - Premium ClassName Utility (cn.js)
 * * This utility elegantly merges Tailwind CSS classes conditionally.
 * By keeping this dependency-free (no external npm packages required), 
 * we ensure the application remains incredibly lightweight and fast.
 * * @param  {...any} inputs - Can be strings, arrays, or objects with boolean values
 * @returns {string} - A perfectly formatted string of active CSS classes
 * * @example
 * // Returns "bg-white text-black text-lg"
 * cn('bg-white', isActive && 'text-black', { 'text-lg': true, 'hidden': false })
 */

export function cn(...inputs) {
  const classes = [];

  for (let i = 0; i < inputs.length; i++) {
    const input = inputs[i];
    
    // Ignore falsey values (false, null, undefined, 0, "")
    if (!input) continue;

    // Handle standard strings and numbers
    if (typeof input === 'string' || typeof input === 'number') {
      classes.push(input);
    } 
    // Handle arrays recursively
    else if (Array.isArray(input)) {
      if (input.length) {
        const inner = cn(...input);
        if (inner) {
          classes.push(inner);
        }
      }
    } 
    // Handle objects (e.g., { 'bg-gold': isHovered, 'hidden': !isVisible })
    else if (typeof input === 'object') {
      // Ensure it's a standard object and not a React element or something else
      if (input.toString !== Object.prototype.toString && !input.toString.toString().includes('[native code]')) {
        classes.push(input.toString());
        continue;
      }

      for (const key in input) {
        // If the object key has a truthy value, add the key to our classes array
        if (Object.hasOwn(input, key) && input[key]) {
          classes.push(key);
        }
      }
    }
  }

  // Join all active classes with a single space and return
  return classes.join(' ');
}