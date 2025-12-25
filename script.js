let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;
let lastLapTime = 0;

const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const millisecondsDisplay = document.getElementById('milliseconds');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapsList = document.getElementById('lapsList');

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);

// Disable pause button initially
pauseBtn.disabled = true;

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        startBtn.textContent = 'Lap';
        startBtn.classList.remove('btn-start');
        startBtn.classList.add('btn-lap');
        pauseBtn.disabled = false;
        pauseBtn.style.opacity = '1';
        pauseBtn.style.cursor = 'pointer';
        startBtn.removeEventListener('click', start);
        startBtn.addEventListener('click', recordLap);
    }
}

function pause() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        startBtn.textContent = 'Resume';
        startBtn.classList.remove('btn-lap');
        startBtn.classList.add('btn-start');
        pauseBtn.disabled = true;
        pauseBtn.style.opacity = '0.5';
        pauseBtn.style.cursor = 'not-allowed';
        startBtn.removeEventListener('click', recordLap);
        startBtn.addEventListener('click', start);
    }
}

function reset() {
    clearInterval(timerInterval);
    startTime = 0;
    elapsedTime = 0;
    isRunning = false;
    lapCount = 0;
    lastLapTime = 0;
    
    minutesDisplay.textContent = '00';
    secondsDisplay.textContent = '00';
    millisecondsDisplay.textContent = '00';
    
    startBtn.textContent = 'Start';
    startBtn.classList.remove('btn-lap');
    startBtn.classList.add('btn-start');
    pauseBtn.disabled = true;
    pauseBtn.style.opacity = '0.5';
    pauseBtn.style.cursor = 'not-allowed';
    startBtn.removeEventListener('click', recordLap);
    startBtn.addEventListener('click', start);
    
    lapsList.innerHTML = '';
}

function recordLap() {
    console.log('recordLap called, isRunning:', isRunning);
    if (isRunning) {
        lapCount++;
        const currentLapTime = elapsedTime - lastLapTime;
        const totalTime = formatTime(elapsedTime);
        const lapTime = formatTime(currentLapTime);
        lastLapTime = elapsedTime;
        
        const lapItem = document.createElement('li');
        lapItem.innerHTML = `<span>Lap ${lapCount}</span><span>${lapTime}</span><span class="total">Total: ${totalTime}</span>`;
        lapsList.insertBefore(lapItem, lapsList.firstChild);
        
        console.log(`Lap ${lapCount}: ${lapTime} (Total: ${totalTime})`);
        console.log('lapsList HTML:', lapsList.innerHTML);
    } else {
        console.log('recordLap: timer not running');
    }
}

function updateDisplay() {
    elapsedTime = Date.now() - startTime;
    
    const totalMilliseconds = Math.floor(elapsedTime / 10);
    const minutes = Math.floor(totalMilliseconds / 6000);
    const seconds = Math.floor((totalMilliseconds % 6000) / 100);
    const milliseconds = totalMilliseconds % 100;
    
    minutesDisplay.textContent = String(minutes).padStart(2, '0');
    secondsDisplay.textContent = String(seconds).padStart(2, '0');
    millisecondsDisplay.textContent = String(milliseconds).padStart(3, '0');
}

function formatTime(time) {
    const totalMilliseconds = Math.floor(time / 10);
    const minutes = Math.floor(totalMilliseconds / 6000);
    const seconds = Math.floor((totalMilliseconds % 6000) / 100);
    const milliseconds = totalMilliseconds % 100;
    
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(3, '0')}`;
}
