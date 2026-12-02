class CoffeeMachine {
  makeCoffee() {
    this.#boilWater();
    this.#brewCoffee();
    console.log("Coffee is ready!");
  }

  #boilWater() {
    console.log("Boiling Water...");
  }

  #brewCoffee() {
    console.log("Brewing Coffee...");
  }
}

const machine = new CoffeeMachine();

machine.makeCoffee();

// Quiz 1
class Car {
  #engineStatus = "OFF";

  startCar() {
    this.#startEngine();
    console.log("Car started!");
  }

  #startEngine() {
    this.#engineStatus = "ON";
  }

  getEngineStatus() {
    return this.#engineStatus;
  }
}
const car = new Car();

car.startCar();
console.log(car.getEngineStatus()); // ON
