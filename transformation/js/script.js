const button = document.querySelector("#permission-button");
const modeLabel = document.querySelector("#mode-label");
const title = document.querySelector("#title");
const message = document.querySelector("#message");
const finePrint = document.querySelector("#fine-print");
const signalLog = document.querySelector("#signal-log");

const signals = [
  "signal 01: attention recorded",
  "signal 02: hesitation measured",
  "signal 03: preference inferred",
  "signal 04: a small permission becomes a pattern"
];

let signalNumber = 0;
let signalTimer;

function addSignal() {
  if (signalNumber >= signals.length) {
    clearInterval(signalTimer);
    return;
  }

  const signal = document.createElement("p");
  signal.classList.add("signal");
  if (signalNumber === signals.length - 1) {
    signal.classList.add("warning");
  }
  signal.textContent = signals[signalNumber];
  signalLog.appendChild(signal);
  signalNumber++;
}

function transformPage() {
  document.body.classList.add("observed");
  modeLabel.textContent = "observation active";
  title.textContent = "Permission received";
  message.textContent = "The page no longer asks what it can remember. It begins deciding what your answer means.";
  finePrint.textContent = "Click again to return to the request.";
  button.textContent = "Undo observation";
  button.removeEventListener("click", transformPage);
  button.addEventListener("click", resetPage);
  addSignal();
  signalTimer = setInterval(addSignal, 900);
}

function resetPage() {
  document.body.classList.remove("observed");
  modeLabel.textContent = "a quiet request";
  title.textContent = "A Small Permission";
  message.textContent = "May this page remember one small thing for you?";
  finePrint.textContent = "Nothing leaves this page. Probably.";
  button.textContent = "Yes, remember it";
  signalLog.innerHTML = "";
  signalNumber = 0;
  clearInterval(signalTimer);
  button.removeEventListener("click", resetPage);
  button.addEventListener("click", transformPage);
}

button.addEventListener("click", transformPage);
