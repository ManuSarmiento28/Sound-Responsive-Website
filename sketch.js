const startBtn = document.getElementById("startBtn");
const statusText = document.getElementById("status");
const volumeText = document.getElementById("volumeText");
const reactImg = document.getElementById("reactImg");
const bars = document.querySelectorAll(".bar");

let analyser, dataArray, started = false;
startBtn.onclick = startMic;

async function startMic() {
  if (!navigator.mediaDevices) {
  statusText.textContent = "Status: mic not supported";
  return;}

  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    analyser = ctx.createAnalyser();
    const mic = ctx.createMediaStreamSource(stream);
    mic.connect(analyser);
    analyser.fftSize = 128;
    dataArray = new Uint8Array(analyser.frequencyBinCount);
    started = true;
    statusText.textContent = "Status: microphone active";
    animate();
  } catch {
    statusText.textContent = "Status: microphone blocked";
  }}

function animate() {
  if (!started) return;
  analyser.getByteFrequencyData(dataArray);
  let level = dataArray.reduce((a, b) => a + b) / dataArray.length / 255;
  volumeText.textContent = "Volume: " + level.toFixed(2);
  reactImg.style.transform = `
  translateY(${-level * 20}px)
  scale(${1 + level * 0.8})
   rotate(${level * 16 - 8}deg)`;

  reactImg.style.filter = `brightness(${1 + level * 1.2})`;
  let bg = 15 + level * 100;
  document.body.style.background = `rgb(${bg / 3}, ${bg / 3}, ${bg})`;
  bars.forEach((bar, i) => {
  bar.style.height = 20 + (dataArray[i * 2] || 0) / 255 * 90 + "px";
  });

  statusText.textContent =
   level < 0.05 ? "Status: quiet" :
   level < 0.15 ? "Status: talking" :
   "Status: loud";

requestAnimationFrame(animate);
}