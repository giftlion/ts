type Person = {
  name: string;
  age: number;
};

const logPerson = (person: Person): void => {
  console.log(`Name: ${person.name}, Age: ${person.age}`);
};

const personA = {
  name: "John Doe",
  age: 30,
};

logPerson(personA);


logPerson({
  name: "Jane Smith",
  age: 25,
  email: "jane.smith@example.com",
});

logPerson({
  ...{
    name: "Jane Smith",
    age: 25,
    email: "jane.smith@example.com",
  },
});

const personB = {
  name: "Jane Smith",
  age: 25,
  email: "jane.smith@example.com",
};

logPerson(personB);

const personC = {
  name: "Alice Johnson",
  age: 28,
  ...{ email: "alice.johnson@example.com" },
} satisfies Person;

logPerson(personC);
