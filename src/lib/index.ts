export function isNumber<T>(num: T | number): num is number {
  return typeof num === 'number';
}

export function handleExpandableArea(element: HTMLTextAreaElement) {
  const scrollPosition = window.scrollY;

  element.style.height = 'auto';
  element.style.height = element.scrollHeight + 2 + 'px';

  window.scrollTo(0, scrollPosition);
}

function isAround(value: number, min: number, max: number): boolean {
  return value >= min && value <= max;
}

function getPercentage(amount: number, max: number) {
  return (amount / max) * 100;
}

export function getCharCountColour(charCount: number, min: number, max: number) {
  // chararacter count hasn't reached the minimum
  if (isAround(charCount, 0, min)) return "text-gray-400";

  const percentage = getPercentage(charCount, max);
  
  // character count is between the minimum and 50% 
  if (isAround(percentage, 0, 50)) return "text-lime-400";

  // character count is between 50% and 80%
  if (isAround(percentage, 50, 80)) return "text-orange-400";

  // character count has reached the maximum
  return "text-rose-400";
}