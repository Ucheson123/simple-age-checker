document.getElementById("check-btn").addEventListener('click', function () {
let getAge = Number(document.getElementById("input-age").value);
let result = ""

if (getAge < 18 && getAge > 0){
    result = "You are a minor.";
} else if (getAge >= 18 && getAge < 60){
    result = "You are an adult.";
} else if (getAge < 0){
    result = "Age cannot be negative. Please type in a valid age.";
} else if (isNaN(getAge) || getAge === 0){
    result = "Please type in your real age.";
} else {
    result = "You are in your advanced age.";
}

document.getElementById("result").textContent = result;
});