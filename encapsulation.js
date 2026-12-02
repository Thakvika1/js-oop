class BankAccount {
  // JavaScript provides private fields using #
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const account = new BankAccount(1000);

account.deposit(500);
console.log(account.getBalance()); // 1500

// Error You cannot access a private field from outside its class.
// console.log(account.#balance);

// Quiz
class Student {
  #score;

  constructor(score) {
    this.#score = score;
  }

  setScore(newScore) {
    if (newScore >= 0 && newScore <= 100) {
      this.#score = newScore;
    }
  }

  getScore() {
    return this.#score;
  }
}

const student = new Student(80);

student.setScore(95);
console.log(student.getScore()); // 95

student.setScore(150);
console.log(student.getScore()); // 95

// Quiz 2
class User {
  #password;

  constructor(password) {
    this.#password = password;
  }

  checkPassword(password) {
    return password === this.#password;
  }

  changePassword(newPassword) {
    if (newPassword.length >= 6) {
      this.#password = newPassword;
      return true;
    }

    return false;
  }
}

const user = new User("123456");

user.checkPassword("123456"); // true

user.changePassword("abcdef");

user.checkPassword("abcdef"); // true

// Quiz 3

class Bank {
  #balance;

  constructor(balance) {
    this.#balance = balance;
  }

  deposit(amount) {
    if (amount > 0) {
      this.#balance += amount;
    }
  }

  withdraw(amount) {
    if (amount > 0 && amount <= this.#balance) {
      this.#balance -= amount;
    } else {
      return "Not enough balance or invalid amount";
    }
  }

  getBalance() {
    return this.#balance;
  }
}

const bankAccount = new Bank(1000);

bankAccount.deposit(500);
bankAccount.withdraw(300);

console.log(bankAccount.getBalance()); // 1200

bankAccount.withdraw(2000);

console.log(bankAccount.getBalance()); // 1200

console.log(bankAccount.getBalance()); // 1200
