let target = 0;
let total = 0;
let isFull = false;

function setTarget() {
  if (isFull) return;

  const input = document.getElementById("targetInput").value;
  target = parseInt(input) || 0;
  total = 0;
  isFull = false;

  document.getElementById("targetTabungan").textContent = `Target: Rp${target.toLocaleString()}`;
  document.getElementById("totalTabungan").textContent = `Total Tabungan: Rp${total.toLocaleString()}`;
  document.getElementById("persentase").textContent = `Pencapaian: 0%`;

  enableInputs(true);
}

function addSavings() {
  if (isFull) return;

  const input = document.getElementById("amountInput").value;
  const amount = parseInt(input) || 0;

  total += amount;
  if (total >= target) {
    total = target;
    isFull = true;
    celebrate();
    enableInputs(false);
  }

  document.getElementById("totalTabungan").textContent = `Total Tabungan: Rp${total.toLocaleString()}`;
  updateProgress();
}

function updateProgress() {
  let percentage = target > 0 ? (total / target) * 100 : 0;
  percentage = Math.min(percentage, 100);

  document.getElementById("persentase").textContent = `Pencapaian: ${percentage.toFixed(2)}%`;
}

function enableInputs(enabled) {
  document.getElementById("amountInput").disabled = !enabled;
  document.querySelector("button[onclick='addSavings()']").disabled = !enabled;
}

function celebrate() {
  const jsConfetti = new JSConfetti();
  jsConfetti.addConfetti({
    emojis: ['🎀', '💖', '🎉', '🌸', '🧸'],
    emojiSize: 40,
    confettiNumber: 100,
  });

  document.getElementById("popup").style.display = "flex";
}

function restart() {
  location.reload();
}