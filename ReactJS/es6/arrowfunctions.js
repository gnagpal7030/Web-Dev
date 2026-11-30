let myFunction = () => {
    return "Hi";
}

let otherFunction = (val) => val + ", Morning";

// TODO: Important to know about this keyword in normal function and arrow function - interview question.

// a regular function gets its this dynamically based on how it is called, while an arrow function has no this of its own and captures this lexically from the surrounding scope where it was defined.

// Regular Function

const user1 = {
    name: "Aarav",
    greet: function () {
        console.log(this.name); // "Aarav"
    },
};

user1.greet();

const user2 = {
    name: "Aarav",
    greet: () => {
        console.log(this.name); // undefined (inherits outer scope's `this`, not `user`)
    },
};
user2.greet();

// An arrow function inherits this from its enclosing lexical (code) scope at creation time and never changes it—even with .call(), .apply(), .bind(), or new:
const timer = {
    label: "Sync",
    start() {
        setTimeout(() => {
            // Inherits `this` from `start()`, which was called as `timer.start()`
            console.log(this.label); // "Sync"
        }, 100);
    },
};

timer.start();