const UI = {
  // Show/Hide loader
  toggleLoader(show) {
    document.getElementById("loader").classList.toggle("hidden", !show);
    document.getElementById("result-display").classList.toggle("hidden", show);
  },

  // Display result or error
  displayResult(text, isError = false) {
    const display = document.getElementById("result-display");
    display.innerHTML = text;
    display.style.color = isError ? "var(--error)" : "var(--neon-blue)";
    document.getElementById("copy-btn").disabled = isError || !text;
  },

  // Show toast notification
  notify(msg, type = "info") {
    const container = document.getElementById("notification-container");
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.innerText = msg;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
  },

  // Copy to clipboard
  async copyToClipboard() {
    const text = document.getElementById("result-display").innerText;
    await navigator.clipboard.writeText(text);
    this.notify("Copied to clipboard!");
  },
};
