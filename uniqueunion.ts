type letters = "A" | "B" | "C" | "D" | "E";

type Ex = ["A", "B"];

type T0 = Exclude<letters, Ex[number]>;

type D = Extract<"A", letters>;

type ImprovedUniqueTupleFromUnion<
  T extends string | number | symbol,
  Length extends number,
  Acc extends T[] = [],
> = Acc["length"] extends Length
  ? Acc
  : {
      [K in Exclude<T, Acc[number]>]: ImprovedUniqueTupleFromUnion<
        T,
        Length,
        [...Acc, K]
      >;
    }[Exclude<T, Acc[number]>];

const letterx: ImprovedUniqueTupleFromUnion<letters, 3> = ["A", "B", "E"];

type g = {
  [K in Exclude<letters, Ex[number]>]: K;
}[Exclude<letters, Ex[number]>];
