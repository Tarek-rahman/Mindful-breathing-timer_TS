const timer = document.getElementById('timer') as HTMLParagraphElement;
const start = document.getElementById('start') as HTMLButtonElement;
const stop = document.getElementById('stop') as HTMLButtonElement;
let time: number;
let timarInterval: number;
let isRaning: boolean = false;
start.addEventListener('click', () => {
  if (!isRaning) {
    time = 90;
    click(time);
    isRaning = true;
  }
});
stop.addEventListener('click', () => {
  clearInterval(timarInterval);
  timer.textContent = 'Breathe In';
  isRaning = false;
});
const click = (times: number) => {
  let timar: number = times;

  timarInterval = setInterval(() => {
    let minutes: number = Math.floor(timar / 60);
    let seconds: number = Math.floor(timar % 60);
    let DispleyMinutes = minutes < 10 ? '0' + minutes : minutes;
    let displeySecond: string | number = seconds < 10 ? '0' + seconds : seconds;
    timer.textContent = DispleyMinutes + ':' + displeySecond;
    if (--timar < 0) {
      clearInterval(timarInterval);
      timer.textContent = 'Breathe Out';

      setTimeout(() => {
        timer.textContent = 'Breathe In';
        click(time);
      }, 3000);
    }
  }, 1000);
};
