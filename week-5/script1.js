function calculateDistance() {
  //  this will alows Get input values
  let x1 = parseFloat(document.getElementById("x1").value);
  let y1 = parseFloat(document.getElementById("y1").value);
  let x2 = parseFloat(document.getElementById("x2").value);
  let y2 = parseFloat(document.getElementById("y2").value);

  //  this is for validation Validate input
  if (isNaN(x1) || isNaN(y1) || isNaN(x2) || isNaN(y2)) {
    document.getElementById("result").innerHTML = "Please enter all four numbers!";
    return;
  }

  //  this is the mathc part Calculate Euclidean distance
  let distance = Math.sqrt(
    Math.pow(x2 - x1, 2) +
    Math.pow(y2 - y1, 2)
  );

  //  thsi will Display result
  document.getElementById("result").innerHTML =
    `<strong>Distance:</strong> ${distance.toFixed(3)}`;
}
