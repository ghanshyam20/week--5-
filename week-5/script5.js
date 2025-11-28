function calculateSum() {
    let n = parseInt(document.getElementById("num").value);

    if (isNaN(n) || n <= 0) {
        document.getElementById("result").innerHTML = "Please enter a positive number.";
        return;
    }

    let sum = 0;

    for (let i = 1; i <= n; i++) {
        sum = sum + i;
    }

    document.getElementById("result").innerHTML = "Sum is: " + sum;
}
