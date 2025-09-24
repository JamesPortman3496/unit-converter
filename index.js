/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let lengthResult = document.getElementById("lengthResult");
let volumeResult = document.getElementById("volumeResult");
let massResult = document.getElementById("massResult");


function convertUnit() {
    const inputValue = parseFloat(document.getElementById("inputValue").value);
    if (isNaN(inputValue)) {
        alert("Please enter a valid number");
        return;
    }

    // Length conversion
    const metersToFeet = (inputValue * 3.281).toFixed(3);
    const feetToMeters = (inputValue / 3.281).toFixed(3);
    document.getElementById("lengthResult").textContent = `${inputValue} meters = ${metersToFeet} feet | ${inputValue} feet = ${feetToMeters} meters`;

    // Volume conversion
    const litersToGallons = (inputValue * 0.264).toFixed(3);
    const gallonsToLiters = (inputValue / 0.264).toFixed(3);
    document.getElementById("volumeResult").textContent = `${inputValue} liters = ${litersToGallons} gallons | ${inputValue} gallons = ${gallonsToLiters} liters`;

    // Mass conversion
    const kilosToPounds = (inputValue * 2.204).toFixed(3);
    const poundsToKilos = (inputValue / 2.204).toFixed(3);
    document.getElementById("massResult").textContent = `${inputValue} kilos = ${kilosToPounds} pounds | ${inputValue} pounds = ${poundsToKilos} kilos`;
}

