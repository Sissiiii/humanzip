// =================================================
// ✅ ➊ Paste your model URL
// =================================================
const URL = "https://teachablemachine.withgoogle.com/models/gCRjg-ZS-/";

// =================================================
// ✔️ Initialize the model and webcam
// =================================================
let model, webcam, ctx, labelContainer, maxPredictions;

// Animation and detection states
let animationLock = false;
let hasOpenedWindow = false;
let isDetectionActive = false; // Master switch for detection
let isWebcamInitialized = false; // To ensure webcam is only initialized once
const THRESHOLD = 0.9;

// Debouncing and Pose Confirmation
let currentPose = null;
let lastPose = null;
let poseStartTime = 0;
const POSE_CONFIRM_MS = 200; // Pose must be held for 200ms to be confirmed

// Preload audio
const hiSound = new Audio('./music/Hi.wav');
hiSound.volume = 1.0; // Ensure it plays at maximum volume (1.0)
const llegLickSound = new Audio('./music/Lleglick.mp3');
llegLickSound.volume = 0.595;
const powerSound = new Audio('./music/Power.mp3');
powerSound.volume = 0.595;
const rlegTiSound = new Audio('./music/Rlegti.wav');
rlegTiSound.volume = 0.29155;
const larmCheerSound = new Audio('./music/LPower.wav');
larmCheerSound.volume = 0.595;

// =================================================
// ✔️ Model and Webcam Initialization
// =================================================
async function initializeModel() {
    const modelURL = URL + "model.json";
    const metadataURL = URL + "metadata.json";
    model = await tmPose.load(modelURL, metadataURL);
    maxPredictions = model.getTotalClasses();
    labelContainer = document.getElementById('label-container');
    for (let i = 0; i < maxPredictions; i++) {
        labelContainer.appendChild(document.createElement('div'));
    }
}

async function initializeWebcam() {
    const size = 200;
    const flip = true;
    webcam = new tmPose.Webcam(size, size, flip);
    await webcam.setup(); // Request access to the webcam
    await webcam.play();
    isWebcamInitialized = true;
    window.requestAnimationFrame(loop); // Start the loop!
}

// =================================================
// ❌ No need to change: continuously updates the webcam feed and runs predictions in real-time
// =================================================
async function loop() {
    if (!isWebcamInitialized) return; // Don't loop if webcam isn't ready
    webcam.update();
    await predict();
    window.requestAnimationFrame(loop);
}

function resetCharacterState() {
    currentPose = null; // Reset pose state
    lastPose = null;
    poseStartTime = 0;

    const lArm = document.getElementById('larm-img');
    const rArm = document.getElementById('rarm-img');
    const lLeg = document.getElementById('lleg-img');
    const rLeg = document.getElementById('rleg-img');
    const powerTextL = document.getElementById('power-text-l');
    const hiTextR = document.getElementById('hi-text-r');
    const dashEffectL = document.getElementById('dash-effect-l');

    lArm.src = './img/Larm.png';
    rArm.src = './img/Rarm.png';
    lLeg.src = './img/Lleg.png';
    rLeg.src = './img/Rleg.png';

    powerTextL.style.display = 'none';
    hiTextR.style.display = 'none';
    dashEffectL.style.display = 'none';

    powerTextL.classList.remove('power-pulse');
    hiTextR.classList.remove('hi-shake');
    lArm.classList.remove('cheer-lift');
    rArm.classList.remove('cheer-lift');

    powerSound.pause();
    powerSound.currentTime = 0;
    larmCheerSound.pause();
    larmCheerSound.currentTime = 0;
    hiSound.pause();
    hiSound.currentTime = 0;
    llegLickSound.pause();
    llegLickSound.currentTime = 0;
    rlegTiSound.pause();
    rlegTiSound.currentTime = 0;

    // Forcefully remove any lingering leg extensions
    const extraLegs = document.querySelectorAll('.extra-leg');
    extraLegs.forEach(leg => leg.remove());
}

// =================================================
// ✔️ Runs the model’s prediction on the current webcam frame (POSE)
// =================================================
async function predict() {
    if (!isDetectionActive) return; // Master switch guard clause

    const { pose, posenetOutput } = await model.estimatePose(webcam.canvas);
    const prediction = await model.predict(posenetOutput);

    // After async operations, check again if detection is still active before updating UI
    if (isDetectionActive) {
        updateUIWithPrediction(prediction);
    }
}

function playRightLegAnimation() {
    if (animationLock) return;
    animationLock = true;

    const legsContainer = document.querySelector('#rleg-wrapper');
    const rLeg = document.getElementById('rleg-img');
    rLeg.src = './img/Rlegti.png';

    // Extension
    for (let i = 1; i <= 3; i++) {
        setTimeout(() => {
            if (!isDetectionActive) return; // Abort if detection was turned off mid-animation
            const extraLeg = document.createElement('img');
            extraLeg.src = './img/Rlegti.png';
            extraLeg.className = 'char-img extra-leg';
            extraLeg.style.left = `${i * 40}px`;
            legsContainer.appendChild(extraLeg);
            rlegTiSound.currentTime = 0;
            rlegTiSound.play();
        }, i * 100);
    }

    // Schedule Retraction
    setTimeout(() => {
        const extraLegs = Array.from(legsContainer.querySelectorAll('.extra-leg'));
        extraLegs.reverse().forEach((leg, i) => {
            setTimeout(() => { leg.remove(); }, i * 100);
        });

        // Schedule final state reset
        setTimeout(() => {
            rLeg.src = './img/Rleg.png';
            animationLock = false;
        }, (extraLegs.length * 100) + 50);

    }, 400);
}

function playLeftLegAnimation() {
    if (animationLock) return;
    animationLock = true;

    const leftLegsContainer = document.querySelector('#lleg-wrapper');
    const lLeg = document.getElementById('lleg-img');
    const dashEffectL = document.getElementById('dash-effect-l');
    lLeg.src = './img/Llegti.png';
    dashEffectL.style.display = 'block';

    // Extension
    for (let i = 1; i <= 3; i++) {
        setTimeout(() => {
            if (!isDetectionActive) return;
            const extraLeg = document.createElement('img');
            extraLeg.src = './img/Llegti.png';
            extraLeg.className = 'char-img extra-leg';
            extraLeg.style.left = `${-i * 40}px`;
            leftLegsContainer.appendChild(extraLeg);
            llegLickSound.currentTime = 0;
            llegLickSound.play();
        }, i * 100);
    }

    // Schedule Retraction
    setTimeout(() => {
        dashEffectL.style.display = 'none';
        const extraLegs = Array.from(leftLegsContainer.querySelectorAll('.extra-leg'));
        extraLegs.reverse().forEach((leg, i) => {
            setTimeout(() => { leg.remove(); }, i * 100);
        });

        // Schedule final state reset
        setTimeout(() => {
            lLeg.src = './img/Lleg.png';
            animationLock = false;
        }, (extraLegs.length * 100) + 50);

    }, 400);
}

function updateUIWithPrediction(prediction) {
    let maxProb = 0;
    let maxIndex = -1;
    for (let i = 0; i < maxPredictions; i++) {
        if (prediction[i].probability > maxProb) {
            maxProb = prediction[i].probability;
            maxIndex = i;
        }
    }

    let bestClass = null;
    if (maxProb >= THRESHOLD) {
        bestClass = prediction[maxIndex].className;
    } else {
        bestClass = 'defult'; // If no pose is detected with high confidence, assume default
    }

    // Debouncing Logic
    if (bestClass !== lastPose) {
        lastPose = bestClass;
        poseStartTime = Date.now();
        // If we are switching away from a leg pose, we don't need to wait.
        // We can immediately set the currentPose to default.
        if (bestClass === 'defult') {
             currentPose = 'defult';
        }
        return; // Start timer for new pose, but don't act on it yet
    }

    const poseDuration = Date.now() - poseStartTime;
    if (poseDuration > POSE_CONFIRM_MS && bestClass !== currentPose) {
        currentPose = bestClass;
    } else if (poseDuration <= POSE_CONFIRM_MS) {
        return; // Not held long enough, do nothing
    }

    // UI Update Logic
    const lArm = document.getElementById('larm-img');
    const rArm = document.getElementById('rarm-img');
    const powerTextL = document.getElementById('power-text-l');
    const hiTextR = document.getElementById('hi-text-r');

    powerTextL.style.display = 'none';
    powerTextL.classList.remove('power-pulse');
    powerSound.pause();
    powerSound.currentTime = 0;
    larmCheerSound.pause();
    larmCheerSound.currentTime = 0;
    hiTextR.style.display = 'none';
    hiTextR.classList.remove('hi-shake');

    switch (currentPose) {
        case 'defult':
            lArm.src = './img/Larm.png';
            rArm.src = './img/Rarm.png';
            lArm.classList.remove('cheer-lift');
            rArm.classList.remove('cheer-lift');
            break;
        case 'Leftcheer_arm':
            lArm.src = './img/LarmCheer.png';
            lArm.classList.add('cheer-lift');
            break;
        case 'Rightcheer_arm':
            rArm.src = './img/RarmCheer.png';
            rArm.classList.add('cheer-lift');
            break;
        case 'RightHi_arm':
            rArm.src = './img/RarmHi.png';
            hiTextR.style.display = 'block';
            hiTextR.classList.add('hi-shake');
            hiSound.play();
            break;
        case 'LeftPower_arm':
            lArm.src = './img/Larmpower.png';
            powerTextL.style.display = 'block';
            powerTextL.classList.add('power-pulse');
            powerSound.play();
            larmCheerSound.play();
            break;
        case 'LeftTi_Leg':
            playLeftLegAnimation();
            currentPose = null; // Reset pose so it can be re-triggered
            break;
        case 'RightTi_Leg':
            playRightLegAnimation();
            currentPose = null; // Reset pose so it can be re-triggered
            break;
    }

    for (let i = 0; i < maxPredictions; i++) {
        const classPrediction = prediction[i].className + ": " + prediction[i].probability.toFixed(2);
        labelContainer.childNodes[i].innerHTML = classPrediction;
    }
}

// =================================================
// ✔️ Setup on page load
// =================================================
$(document).ready(() => {
    initializeModel();
    initializeWebcam(); // Initialize webcam on page load in the background

    // Setup toggle button
    const toggleBtn = document.getElementById('toggle-detection-btn');
    let isWebcamVisible = false;

    toggleBtn.addEventListener('click', async () => {
        isDetectionActive = !isDetectionActive;
        if (isDetectionActive) {
            toggleBtn.textContent = '🟩';
            if (!isWebcamVisible) {
                document.getElementById('webcam-container').appendChild(webcam.canvas);
                document.querySelector('.tm-webcam').classList.add('webcam-active');
                isWebcamVisible = true;
            }
        } else {
            toggleBtn.textContent = '🔴';
            resetCharacterState();
        }
    });
});
