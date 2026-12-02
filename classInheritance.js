class Person {
  constructor(name) {
    this.name = name;
  }

  getDetails() {
    console.log(this.name);
  }
}

class Employee extends Person {
  constructor(name, gender) {
    // put super so it run constructor Person class first
    super(name);
    this.gender = gender;
  }
}

const emp1 = new Employee("John", "Male");

emp1.getDetails();
console.log(emp1.gender);
