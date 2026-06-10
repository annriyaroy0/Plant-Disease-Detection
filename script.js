// ===============================
// Plant Disease Detection Script
// ===============================

const MODEL_URL =
  "https://teachablemachine.withgoogle.com/models/sNfcyjAWe/";

let model;
let maxPredictions;
let stream;

// DOM Elements
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const camera = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const resultBox = document.getElementById("resultBox");
const progressBar = document.getElementById("progressBar");
const percentage = document.getElementById("percentage");

// ===============================
// Load Teachable Machine Model
// ===============================
async function loadModel() {
  try {
    model = await tmImage.load(
      MODEL_URL + "model.json",
      MODEL_URL + "metadata.json"
    );

    maxPredictions = model.getTotalClasses();

    console.log("✅ Model Loaded Successfully");
  } catch (err) {
    console.error("❌ Model Load Error:", err);
  }
}

window.onload = loadModel;

// ===============================
// Upload Image Preview
// ===============================
imageInput.addEventListener("change", function () {
  const file = this.files[0];

  if (file) {
    preview.src = URL.createObjectURL(file);
    preview.style.display = "block";
    camera.style.display = "none";
  }
});

// ===============================
// Open Camera
// ===============================
async function openCamera() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Camera API not supported.");
    return;
  }

  try {
    stream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    camera.srcObject = stream;
    camera.style.display = "block";

    console.log("📷 Camera Started");
  } catch (err) {
    console.error(err);
    alert("Camera Error: " + err.message);
  }
}

// ===============================
// Capture Image
// ===============================
function captureImage() {
  if (!camera.srcObject) {
    alert("Please open camera first.");
    return;
  }

  const context = canvas.getContext("2d");

  canvas.width = camera.videoWidth;
  canvas.height = camera.videoHeight;

  context.drawImage(
    camera,
    0,
    0,
    canvas.width,
    canvas.height
  );

  const imageData = canvas.toDataURL("image/png");

  preview.src = imageData;
  preview.style.display = "block";

  camera.style.display = "none";

  if (stream) {
    stream.getTracks().forEach(track => track.stop());
  }
}

// ===============================
// Analyze Plant Image
// ===============================
async function analyzeImage() {
  if (!model) {
    alert("Model is still loading...");
    return;
  }

  if (!preview.src || preview.src === "") {
    alert("Please upload or capture an image.");
    return;
  }

  try {
    const predictions = await model.predict(preview);

    let bestPrediction = predictions[0];

    predictions.forEach(prediction => {
      if (
        prediction.probability >
        bestPrediction.probability
      ) {
        bestPrediction = prediction;
      }
    });

    const confidence = (
      bestPrediction.probability * 100
    ).toFixed(2);

    resultBox.innerHTML = `
      <h3>${bestPrediction.className}</h3>
      <p>Confidence: ${confidence}%</p>
    `;

    progressBar.style.width = confidence + "%";
    percentage.innerText = confidence + "%";

    console.log(bestPrediction);

  } catch (err) {
    console.error(err);
    alert("Prediction Error");
  }
}

// ===============================
// Smooth Scroll Navigation
// ===============================
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

// ===============================
// Navbar Shadow on Scroll
// ===============================
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0,0,0,0.6)";
  } else {
    navbar.style.background = "rgba(0,0,0,0.2)";
  }
});