import type { Compare, Minus, NumToTuple, Plus } from "./helperTypes.js";

type TupleIt<
  left extends number[],
  pivot extends number,
  right extends number[]
> = [...left, pivot, ...right];

type Pivot<T extends number[]> = T[Minus<T["length"], 1>];

type CompareNumber<A extends number, B extends number> = Compare<
  NumToTuple<A>,
  NumToTuple<B>
>;

type ArratWithOutLast<Arr extends number[]> = Arr extends [
  ...infer all,
  infer _
]
  ? all
  : [];

type BiggerThan<
  T extends number[],
  pivot extends number,
  Acc extends number[] = [],
  index extends number = 0
> = T["length"] extends index
  ? Acc
  : CompareNumber<T[index], pivot> extends "greaterThan"
  ? BiggerThan<T, pivot, [...Acc, T[index]], Plus<index, 1> & number>
  : BiggerThan<T, pivot, Acc, Plus<index, 1> & number>;

type SmallerThan<
  T extends number[],
  pivot extends number,
  Acc extends number[] = [],
  index extends number = 0
> = T["length"] extends index
  ? Acc
  : CompareNumber<T[index], pivot> extends "equalTo" | "lessThan"
  ? SmallerThan<T, pivot, [...Acc, T[index]], Plus<index, 1> & number>
  : SmallerThan<T, pivot, Acc, Plus<index, 1> & number>;

export type quickSort<T extends number[]> = T["length"] extends 1 | 0
  ? T
  : TupleIt<
      quickSort<SmallerThan<ArratWithOutLast<T>, Pivot<T>>>,
      Pivot<T>,
      quickSort<BiggerThan<ArratWithOutLast<T>, Pivot<T>>>
    >;

type TestPivot = Pivot<[1, 2, 3, 4, 5]>;
type TestArratWithOoutLast1 = ArratWithOutLast<[1, 2, 3, 4]>;
type TestArratWithOoutLast2 = ArratWithOutLast<[]>;
type TestBiggerThan = BiggerThan<[1, 6, 5, 4, 2], 3>;
type TestSmallerThan = SmallerThan<[1, 6, 5, 4, 2], 3>;

type TestquickSort = quickSort<[1, 4, 6, 3, 7, 2, 1, 4]>;
