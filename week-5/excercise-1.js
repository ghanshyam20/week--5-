function convertTemp() {
  // this will  Get value from input field
  let celsius = parseFloat(document.getElementById("celsius").value);

  //  this will Check if input is valid
  if (isNaN(celsius)) {
    document.getElementById("result").innerHTML = "Please enter a valid number!";
    return;
  }

  // Convert Celsius to Fahrenheit and Kelvin
  let fahrenheit = (celsius * 9/5) + 32;
  let kelvin = celsius + 273.15;

  // Display the results
  document.getElementById("result").innerHTML = `
    <strong>Results:</strong><br>
    Fahrenheit: ${fahrenheit.toFixed(2)} °F <br>
    Kelvin: ${kelvin.toFixed(2)} K
  `;
}
