const propName = 'name';
const person = {
    name: 'John',
    age: 30,
    address: {
        city: 'New York',
        zip: '10001',
    },
    sayHello: function () {
        console.log(`Hello, my name is ${this.name}`);
    },
    ['propName']: 123,
}

person.sayHello();
console.log(person, person.propName);


const dog = new Object();
dog.name = 'Buddy';
console.log(dog)


const books = {
    title: 'The Great Gatsby',
}
const book = Object.create(books);
book.author = 'F. Scott Fitzgerald';
console.log(book, book.title, book.__proto__);



function createPerson(name, age) {
    return {
        name,
        age,
        sayHello() {
            console.log(`Hello, my name is ${this.name}`);
        },
    }
}

const person1 = createPerson('John', 30);
person1.sayHello();
const person2 = createPerson('Jane', 25);
person2.sayHello();