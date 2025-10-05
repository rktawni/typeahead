let timer;
export function debounce(func, duration=500){
  if(timer)clearTimeout(timer);
  timer = setTimeout(func,duration);
}