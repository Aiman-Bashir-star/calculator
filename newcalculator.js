// METHOD # 1

// let expression = "";

// document.getElementById("0").addEventListener("click", () => {
//   expression = expression + "0";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("1").addEventListener("click", () => {
//   expression = expression + "1";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("2").addEventListener("click", () => {
//   expression = expression + "2";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("3").addEventListener("click", () => {
//   expression = expression + "3";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("4").addEventListener("click", () => {
//   expression = expression + "4";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("5").addEventListener("click", () => {
//   expression = expression + "5";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("6").addEventListener("click", () => {
//   expression = expression + "6";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("7").addEventListener("click", () => {
//   expression = expression + "7";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("8").addEventListener("click", () => {
//   expression = expression + "8";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("9").addEventListener("click", () => {
//   expression = expression + "9";
//   document.getElementById("display").value = expression;
// });

// document.getElementById(".").addEventListener("click", () => {
//   expression = expression + ".";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("+").addEventListener("click", () => {
//   expression = expression + "+";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("-").addEventListener("click", () => {
//   expression = expression + "-";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("*").addEventListener("click", () => {
//   expression = expression + "*";
//   document.getElementById("display").value = expression;
// });

// document.getElementById("/").addEventListener("click", () => {
//   expression = expression + "/";
//   document.getElementById("display").value = expression;
// });

// METHOD # 2

let expression = "";

// Create an array of button IDs and corresponding symbols
const buttons = [
  "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", ".", "+", "-", "*", "/"
];

// Loop through the buttons array to add event listeners
buttons.forEach(button => {
  document.getElementById(button).addEventListener("click", () => {
    expression += button;  // Add the button value to the expression
    document.getElementById("display").value = expression;       // Update the display
  });
});


function calculate() {
  const result = eval(expression);
  document.getElementById("display").value = result;
  expression="";

}
