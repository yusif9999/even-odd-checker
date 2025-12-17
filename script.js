let number = prompt("Enter a number:");

if (number === null) {
    alert("User cancelled the prompt.");
} else if (isNaN(number)) {
    alert("Please enter a valid number.");
} else if (number.trim() === "") {
    alert("Input cannot be empty.");
} else {
    if (number % 2 === 0) {
        alert("The number is even.");
    } else {
        alert("The number is odd.");
    }
}