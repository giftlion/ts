import { Prettify } from "../draft";

type foo = {
  name: string;
  age: string;
};
type coo = {
  age: number;
  sex: string;
};

type Merge<A extends {}, B extends {}> = {
  [K in keyof A | keyof B]: K extends keyof B
    ? B[K]
    : K extends keyof A
      ? A[K]
      : never;
};

type ResultQW = Merge<foo, coo>; // expected to be {name: string, age: number, sex: string}
