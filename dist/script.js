const timer = document.getElementById('timer');
const start = document.getElementById('start');
const stop = document.getElementById('stop');
let time;
let timarInterval;
let isRaning = false;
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
const click = (times) => {
    let timar = times;
    timarInterval = setInterval(() => {
        let minutes = Math.floor(timar / 60);
        let seconds = Math.floor(timar % 60);
        let DispleyMinutes = minutes < 10 ? '0' + minutes : minutes;
        let displeySecond = seconds < 10 ? '0' + seconds : seconds;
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
export {};
//# sourceMappingURL=script.js.map