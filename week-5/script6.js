let input = prompt("Enter a positive integer:");
let n = parseInt(input);

let output = "";

if (isNaN(n) || n <= 0) {
    output = "Please put  a valid positive number.";
} else {
    output += "<table border='1' cellpadding='5'>";

    for (let i = 1; i <= n; i++) {
        output += "<tr>";

        for (let j = 1; j <= n; j++) {
            let product = i * j;
            output += "<td>" + product + "</td>";
        }

        output += "</tr>";
    }

    output += "</table>";
}

document.getElementById("table").innerHTML = output;
