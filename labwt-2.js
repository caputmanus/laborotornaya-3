function User(name, age) {
        this.name = name
        this.age = age
        this.sayHello = function() {
                console.log(`Hi! My name is ${name} and I'm ${age} years old.`)
        }
}

const alena = new User("Алёна", 23)
const dmitriy = new User("Дмитрий", 30)
alena.sayHello()
dmitriy.sayHello()