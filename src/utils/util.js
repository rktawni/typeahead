export function debounce(func, duration = 500) {
  let timer;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(()=>func.apply(this, args), duration);
  }
}