export type Eq<A, B> = B extends A
  ? A extends B
    ? "pass"
    : "failed"
  : "failed";

export type PlusTuple<A extends number[], B extends number[]> = [...A, ...B];

export type MinusTuple<
  left extends never[],
  right extends never[]
> = left extends [...right, ...infer rest] ? rest : never;

export type Plus<A extends number, B extends number> = PlusTuple<
  NumToTuple<A>,
  NumToTuple<B>
>["length"];

export type Minus<A extends number, B extends number> = MinusTuple<
  NumToTuple<A>,
  NumToTuple<B>
>["length"];

export type Compare<
  left extends never[],
  right extends never[]
> = left extends [...right, ...never[]]
  ? right extends [...left, ...never[]]
    ? "equalTo"
    : "greaterThan"
  : "lessThan";

export type CompareNum<left extends number, right extends number> = Compare<
  NumToTuple<left>,
  NumToTuple<right>
>;

export type NumToTuple<
  T extends number,
  A extends never[] = []
> = T extends A["length"] ? A : NumToTuple<T, [...A, never]>;
