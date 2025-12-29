import { Prettify } from "../draft";
// Implement the built-in Readonly<T> generic without using it.

// Constructs a type with all properties of T set to readonly, meaning the properties of the constructed type cannot be reassigned.

// For example:

type MyReadonly<T extends {}> = {
  readonly [P in keyof T]: T[P];
};

interface Todo1 {
  title: string;
  description: string;
}

type Read = MyReadonly<Todo1>;

// Implement a generic DeepReadonly<T> which make every parameter of an object - and its sub-objects recursively - readonly.
// You can assume that we are only dealing with Objects in this challenge. Arrays, Functions, Classes and so on do not need to be taken into consideration. However, you can still challenge yourself by covering as many different cases as possible.
// For example:

type DeepReadOnly<T> = {
  readonly [P in keyof T]: Prettify<DeepReadOnly<T[P]>>;
};

type Todo2 = {
  title: string;
  user: {
    name: string;
    account: {
      password: number;
    };
  };
};

type TestDeepReadOnly = Prettify<DeepReadOnly<Todo2>>;

