// Sometimes, you may want to look up a type in a union by its attributes.

// In this challenge, we would like to get the corresponding type by searching for the common type field in the union Cat | Dog. In other words, we will expect to get Dog for LookUp<Dog | Cat, 'dog'> and Cat for LookUp<Dog | Cat, 'cat'> in the following example.

interface Cat {
  type: "cat";
  breeds: "Abyssinian" | "Shorthair" | "Curl" | "Bengal";
}

interface Dog {
  type: "dog";
  breeds: "Hound" | "Brittany" | "Bulldog" | "Boxer";
  color: "brown" | "white" | "black";
}

// doesnt work!!!
type LookUp<T extends { type: string }, A extends string> = T["type"] extends A
  ? T
  : never;

type LookUpCorrected<T extends { type: string }, A extends string> = T extends {
  type: A;
}
  ? T
  : never;

type MyDogType = LookUp<Cat | Dog, "dog">;
type MyDogTypeA = LookUpCorrected<Cat | Dog, "dog">;

type A = Dog | Cat extends { type: "dog" } ? Dog : never;
type B = Dog["type"] | Cat["type"] extends "dog" ? Dog : never;
