import type {
  Compare,
  CompareNum,
  Eq,
  Minus,
  NumToTuple,
  Plus,
} from "./helperTypes";

type DividewithOutRemainder<
  Dividend extends number,
  Divisor extends number,
  Counter extends number = 0
> = Minus<Dividend, Divisor> extends never
  ? Counter
  : DividewithOutRemainder<Minus<Dividend, Divisor>, Divisor, Plus<Counter, 1>>;

type BiggerCutAnArrayByIndex<
  Arr extends number[],
  Index extends number,
  NewArr extends number[] = []
> = Arr["length"] extends Index
  ? NewArr
  : BiggerCutAnArrayByIndex<Arr, Plus<Index, 1>, [...NewArr, Arr[Index]]>;

type SmallerCutAnArrayByIndex<
  Arr extends number[],
  Index extends number,
  NewArr extends number[] = []
> = Arr["length"] extends 1
  ? []
  : Index extends 0
  ? NewArr
  : SmallerCutAnArrayByIndex<
      Arr,
      Minus<Index, 1>,
      [Arr[Minus<Index, 1>], ...NewArr]
    >;

type BinarySearch<
  Arr extends number[],
  Num extends number,
  RealIndex extends number = 0
> = Arr["length"] extends 0
  ? -1
  : CompareNum<
      Arr[DividewithOutRemainder<Arr["length"], 2>],
      Num
    > extends "equalTo"
  ? Plus<DividewithOutRemainder<Arr["length"], 2>, RealIndex>
  : CompareNum<
      Num,
      Arr[DividewithOutRemainder<Arr["length"], 2>]
    > extends "greaterThan"
  ? BinarySearch<
      BiggerCutAnArrayByIndex<Arr, DividewithOutRemainder<Arr["length"], 2>>,
      Num,
      Plus<RealIndex, DividewithOutRemainder<Arr["length"], 2>  >
    >
  : BinarySearch<
      SmallerCutAnArrayByIndex<Arr, DividewithOutRemainder<Arr["length"], 2>>,
      Num
    >;

    
type Test = [
  Eq<DividewithOutRemainder<10, 2>, 5>,
  Eq<DividewithOutRemainder<11, 2>, 5>,
  Eq<BiggerCutAnArrayByIndex<[1, 2, 3, 4, 5], 2>, [3, 4, 5]>,
  Eq<BiggerCutAnArrayByIndex<[1], 1>, []>,
  Eq<SmallerCutAnArrayByIndex<[1, 2, 3, 4, 5], 2>, [1, 2]>,
  Eq<SmallerCutAnArrayByIndex<[1], 1>, []>,
  Eq<BinarySearch<[1, 2, 3, 4, 5], 2>, 1>,
  Eq<BinarySearch<[1, 2, 3, 4, 5], 5>, 4>
];
