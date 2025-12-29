import type { Com pare, Minus, NumToTuple, Plus } from "./helperTypes";

type Flip<T> = T extends [infer a, infer b] ? [b, a] : T;

type CompareNumber<A extends number, B extends number> = Compare<
  NumToTuple<A>,
  NumToTuple<B>
>;

type ReplaceIndexAndNext<
  T extends number[],
  Index extends number,
  Acc extends number[] = []
> = T extends [infer Head, infer Second, ...infer Rest]
  ? Acc["length"] extends Index
    ? ReplaceIndexAndNext<Rest, Index, [...Acc, Second, Head]>
    : ReplaceIndexAndNext<[Second, ...Rest], Index, [...Acc, Head]>
  : T extends [infer Head, ...infer Rest]
  ? ReplaceIndexAndNext<Rest, Index, [...Acc, Head]>
  : Acc;

type PushTheBiggerToTheEnd<
  Arr extends number[],
  Steps extends number = 0
> = Arr["length"] extends Plus<Steps, 1>
  ? Arr
  : CompareNumber<Arr[Steps], Arr[Plus<Steps, 1>]> extends "greaterThan"
  ? PushTheBiggerToTheEnd<ReplaceIndexAndNext<Arr, Steps>, Plus<Steps, 1>>
  : PushTheBiggerToTheEnd<Arr, Plus<Steps, 1>>;

type BubbleSort<
  Arr extends number[],
  Counter extends number = 0
> = Arr["length"] extends Counter
  ? Arr
  : BubbleSort<PushTheBiggerToTheEnd<Arr>, Plus<Counter, 1>>;

type Test = [
  Eq<ReplaceIndexAndNext<[1, 2, 3, 4, 5, 6], 2>, [1, 2, 4, 3, 5, 6]>,
  Eq<PushTheBiggerToTheEnd<[1, 5, 2, 3]>, [1, 2, 3, 5]>,
  Eq<BubbleSort<[4, 5, 2, 3 ,6]>, [2, 3, 4, 5 ,6]>
];
