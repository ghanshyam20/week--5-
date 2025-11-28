function checkTriangle() {
  //  this will take the values and Read the inputs
  let a = parseFloat(document.getElementById("a").value);
  let b = parseFloat(document.getElementById("b").value);
  let c = parseFloat(document.getElementById("c").value);

  //  this will Validate input
  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    document.getElementById("result").innerHTML = "Please enter all three sides!";
    return;
  }

  //this will  Check if triangle sides are positive
  if (a <= 0 || b <= 0 || c <= 0) {
    document.getElementById("result").innerHTML = "Side lengths must be positive!";
    return;
  }

  // this will compare  Triangle classification using &&, ||, !
  let result = "";

  // All sides equal
  if (a === b && b === c) {
    result = "Equilateral Triangle";
  }
  // Two sides equal
  else if (a === b || b === c || a === c) {
    result = "Isosceles Triangle";
  }
  // No equal sides
  else if (a !== b && b !== c && a !== c) {
    result = "Scalene Triangle";
  }

  // Print result
  document.getElementById("result").innerHTML = `<strong>${result}</strong>`;
}
