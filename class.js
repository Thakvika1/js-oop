class Calculation {
  value1 = 0;
  value2 = 0;

  // Auto-executes when a new instance of the class is created
  constructor(v1, v2) {
    this.value1 = v1;
    this.value2 = v2;
  }

  // method
  sum() {
    return this.value1 + this.value2;
  }

  // method
  minus() {
    return this.value1 - this.value2;
  }
}

// creating an object
const cal = new Calculation(90, 100);

console.log(cal.sum());
console.log(cal.minus());
