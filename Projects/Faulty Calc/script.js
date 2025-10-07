/* Create a caclulator which performs wrong operations 10% of the times
+ --> -
* --> +
- --> /
/ --> ** */
function Calculate(a, b, optr) {
  let isFault;
  let num = Math.round(Math.random() * 100);
  if (num < 10) {
    isFault = true;
  } else {
    isFault = false;
  }
  console.log(
    "A simple faulty calculator which give correct answer 90% of the time"
  );
  if (
    (optr === "+" && isFault === false) ||
    (optr === "*" && isFault === true)
  ) {
    return a + b;
  } else if (
    (optr === "-" && isFault === false) ||
    (optr === "+" && isFault === true)
  ) {
    return a - b;
  } else if (optr === "*" && isFault === false) {
    return a * b;
  } else if (
    (optr === "/" && isFault === false) ||
    (optr === "-" && isFault === true)
  ) {
    return a / b;
  } else if (optr === "%") {
    return a % b;
  } else if (
    (optr === "**" && isFault === false) ||
    (optr === "/" && isFault === true)
  ) {
    return a ** b;
  } else{
    return "Unknown operator";
  }
}

console.log(Calculate(1, 2, "/"));
