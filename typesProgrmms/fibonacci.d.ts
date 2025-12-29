// to build a fibonacci type you need + , - , < 2. we are using extends 1 | 2 for the < 2 and minus plus for + -
import type { Minus, Plus } from "./helperTypes.js";

// type Fibunacci<T extends number> = Minus<T,3> extends never ? 1 : Plus<Fibunacci<Minus<T,1>>,Fibunacci<Minus<T,2>>>
type Fibonacci<T extends number> = T extends 1
  ? 1
  : T extends 2
  ? 1
  : Plus<Fibonacci<Minus<T, 1>>, Fibonacci<Minus<T, 2>>>;

type TestFibonacci17 = Fibonacci<17>;

type FibonacciSequence<
  T extends number,
  Arr extends number[] = []
> = Arr["length"] extends T
  ? Arr
  : FibonacciSequence<T, [...Arr, Fibonacci<Plus<Arr["length"], 1>>]>;

// 17 is the high value that the ts compiler allow
type TestFibonacciSequence17 = FibonacciSequence<17>;
