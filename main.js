const BASE_URL = "https://localhost:7164/api";
let currentMode = "";
let currentAlgo = "";

function nextStep(step, mode = "") {
  if (mode) currentMode = mode;
  document
    .querySelectorAll(".step-section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(`step${step}`).classList.add("active");
}

function prevStep(step) {
  document
    .querySelectorAll(".step-section")
    .forEach((s) => s.classList.remove("active"));
  document.getElementById(`step${step}`).classList.add("active");
}

function selectAlgo(algo) {
  currentAlgo = algo;
  document.getElementById(
    "windowTitle"
  ).innerText = `${algo} ${currentMode.toUpperCase()}`;
  document.getElementById("resultOutput").innerText = "";
  nextStep(3);
}

async function executeAction() {
  const text = document.getElementById("textInput").value;
  const key = document.getElementById("keyInput").value;
  const output = document.getElementById("resultOutput");

  if (!text || !key) {
    alert("Enter text and key first!");
    return;
  }

  output.innerHTML = "Processing...";

  try {
    // الـ API عندك في الـ Controllers بيحتاج الـ Parameters دي في الـ Query String
    // أو كـ Simple Types حسب الـ Signature اللي شفتها في الـ Repo
    const url = new URL(`${BASE_URL}/${currentAlgo}/${currentMode}`);
    url.searchParams.append("text", text);
    url.searchParams.append("key", key);

    const response = await fetch(url, {
      method: "POST",
      headers: { Accept: "*/*" },
    });

    if (!response.ok) {
      throw new Error(`Server Error: ${response.status}`);
    }

    // بما إن الـ API بيرجع الـ Cipher/Plain text مباشرة كـ String
    const result = await response.text();
    output.innerText = result;
  } catch (err) {
    output.innerHTML = `<span style="color:red">Connection Failed. Check CORS or URL.</span>`;
  }
}
