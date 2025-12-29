type Add<left extends never[], right extends never[]> = [...left, ...right];

type increment<value extends never[]> = Add<value, [never]>;

// a recursive type
type numberToTuple<value extends number, accumulator extends never[] = []> =
  // will add values ti the array until the amount will be the value
  value extends accumulator["length"]
    ? accumulator
    : numberToTuple<value, increment<accumulator>>;

type compare<left extends never[], right extends never[]> = left extends [
  ...right,
  ...never[]
]
  ? right extends [...left, ...never[]]
    ? "equalTo"
    : "greaterThan"
  : "lessThan";

type subtract<left extends never[], right extends never[]> = left extends [
  ...right,
  ...infer rest
]
  ? rest
  : never;

type modulo<dividend extends never[], divisor extends never[]> = compare<
  dividend,
  divisor
> extends "lessThan"
  ? dividend
  : modulo<subtract<dividend, divisor>, divisor>;

type fizzBuzzElement<value extends never[]> = [
  modulo<value, numberToTuple<3>>,
  modulo<value, numberToTuple<5>>
] extends [infer modThree, infer modFive]
  ? [modThree, modFive] extends [[], []]
    ? "fizzbuzz"
    : modThree extends []
    ? "fizz"
    : modFive extends []
    ? "buzz"
    : value["length"]
  : never;

type fizzBuzzSequence<
  length extends number,
  currentIndex extends never[] = [],
  result extends unknown[] = []
> = result["length"] extends length
  ? result
  : fizzBuzzSequence<
      length,
      increment<currentIndex>,
      [...result, fizzBuzzElement<increment<currentIndex>>]
    >;

type fizzBuzzFifteen = fizzBuzzSequence<30>;



