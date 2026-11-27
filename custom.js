const person = {
  name: "sowmya",
  walk() {
    console.log(this);
  },
};

person.walk();
const walk = person.walk.bind(person);
walk();
