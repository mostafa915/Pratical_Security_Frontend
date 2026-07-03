// 1. Configuration of Algorithms
const ALGORITHMS = {
  Caesar: { keyType: "number", keyName: "shiftKey", icon: "fa-italic" },
  Vigenere: { keyType: "text", keyName: "key", icon: "fa-font" },
  Playfair: { keyType: "text", keyName: "key", icon: "fa-table" },
  RailFence: { keyType: "number", keyName: "key", icon: "fa-grip-lines" },
  RowTransposition: {
    keyType: "text",
    keyName: "key",
    icon: "fa-arrows-left-right",
  },
  Monoalphabetic: { keyType: "text", keyName: "key", icon: "fa-random" },
  AutoKey: { keyType: "text", keyName: "key", icon: "fa-key" },
};

let currentAlgo = "Caesar";

// 2. Initialize Navigation
function initNav() {
  const nav = document.getElementById("algo-nav");
  Object.keys(ALGORITHMS).forEach((name) => {
    const link = document.createElement("a");
    link.className = `nav-item ${name === currentAlgo ? "active" : ""}`;
    link.innerHTML = `<i class="fas ${ALGORITHMS[name].icon}"></i> <span>${name}</span>`;
    link.onclick = () => selectAlgorithm(name);
    nav.appendChild(link);
  });
}

// 3. Switch Algorithm Logic
function selectAlgorithm(name) {
  currentAlgo = name;
  document
    .querySelectorAll(".nav-item")
    .forEach((el) => el.classList.remove("active"));
  event.currentTarget.classList.add("active");

  document.getElementById("current-algo-name").innerText = name;
  renderKeyInput();
}

// 4. Dynamic Form Rendering
function renderKeyInput() {
  const container = document.getElementById("dynamic-key-container");
  const config = ALGORITHMS[currentAlgo];

  container.innerHTML = `
        <div class="form-group">
            <label>Key (${
              config.keyType === "number" ? "Integer" : "String"
            })</label>
            <input type="${config.keyType}" id="key-input" name="${
    config.keyName
  }" required>
        </div>
    `;
}

// 5. Handle Cryptography Logic
async function handleAction(action) {
  const text = document.getElementById("input-text").value;
  const keyValue = document.getElementById("key-input").value;
  const keyName = ALGORITHMS[currentAlgo].keyName;

  if (!text || !keyValue) {
    UI.notify("Please fill all fields", "error");
    return;
  }

  const payload = {
    text: text,
    [keyName]:
      ALGORITHMS[currentAlgo].keyType === "number"
        ? parseInt(keyValue)
        : keyValue,
  };

  UI.toggleLoader(true);
  try {
    const result = await ApiService.call(currentAlgo, action, payload);
    UI.displayResult(result);
  } catch (err) {
    UI.displayResult(err.message, true);
  } finally {
    UI.toggleLoader(false);
  }
}

// 6. Event Listeners
document.getElementById("btn-encrypt").addEventListener("click", (e) => {
  e.preventDefault();
  handleAction("encrypt");
});

document.getElementById("btn-decrypt").addEventListener("click", (e) => {
  e.preventDefault();
  handleAction("decrypt");
});

document
  .getElementById("copy-btn")
  .addEventListener("click", () => UI.copyToClipboard());

// Boot
window.onload = () => {
  initNav();
  renderKeyInput();
};
