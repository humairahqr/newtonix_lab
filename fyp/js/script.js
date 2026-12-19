const forceSlider = document.getElementById("forceSlider");
const massSlider = document.getElementById("massSlider");
const accelerationValue = document.getElementById("accelerationValue");

function calculate() {

    const force = Number(forceSlider.value);
    const mass = Number(massSlider.value);

    const acceleration = force / mass;

    accelerationValue.textContent =
        acceleration.toFixed(2) + " m/s²";
}

forceSlider.addEventListener("input", calculate);
massSlider.addEventListener("input", calculate);

calculate();