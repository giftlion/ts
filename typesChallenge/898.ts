// Implement the JavaScript Array.includes function in the type system. A type takes the two arguments. The output should be a boolean true or false.

// For example:
import type { Eq } from "../typesProgrmms/helperTypes";

// type Includes<T extends any[], U> = {
//   [P in T[number]]: true;
// }[U] extends true
//   ? true
//   : false;

type Includes<T extends any[], U> =
  T[number] extends Exclude<T[number], U> ? false : true;

  
type TestIncludes = [
  Eq<Includes<["Kars", "Esidisi", "Wamuu", "Santana"], "Dio">, false>,
  Eq<Includes<["Kars", "Esidisi", "Wamuu", "Santana"], "Santana">, true>,
];
