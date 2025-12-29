type Drinks = "coffee" | "milk" | "coke" | "water";

type Ext = Extract<Drinks, "milk" | "coffee">;
type Exc = Exclude<Drinks, "milk" | "coffee">;

type Flip<T> = T extends [infer a, infer b] ? [b, a] : T;

type F1 = Flip<[1, 2]>;

// wont work cause T has to be with 2 cells
type F2 = Flip<[1, 2, 3]>;
// will work with this version
// type Flip<T> = T extends [infer a, infer b , ...infer c] ? [b, a] : T;

const func = (a: string, b: number) => {
  return {
    a,
    b,
  };
};

type Args<T> = T extends (...a: infer A) => infer R ? A : never;

type A1 = Args<typeof Math.pow>;
type A2 = Args<typeof func>;
type A3 = (args: A2) => null;

type Head<T> = T extends [infer A, ...infer _] ? A : never;

type H1 = Head<[1, 2, 3, 4]>;
type H2 = Head<[1]>;


type ReverseArray<A extends unknown[]> = A extends [infer A0, ...infer rest]
  ? [...ReverseArray<rest>, A0]
  : [];

type Reverse1 = ReverseArray<[1, 2, 3, 4, 5]>;



type arrayElement<T> = T extends Array<infer element> ? element : never;

type normalArrayElement = arrayElement<number[]>;
type tupleArrayElement = arrayElement<[string, number]>;
type notArrayElement = arrayElement<[{ foo: string }, { bar: number }]>;

type tuplePrefix = [string, number, boolean] extends [...infer rest, boolean]
  ? rest
  : never;

type tupleSuffix = [string, number, boolean] extends [string, ...infer rest]
  ? rest
  : never;



type FilterByTrue<T extends Record<string, boolean>> = {
  [K in keyof T as T[K] extends true ? K : never]: T[K];
};

type Filtered = FilterByTrue<{
  a: true;
  b: false;
  c: true;
  d: false;
}>;

export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

type FilterTrue<T extends Record<string, boolean>> = Prettify<{
  [K in keyof T as T[K] extends true ? K : never]: boolean;
}>;

const filteredObj = <T extends Record<string, boolean>>(
  obj: T
): FilterTrue<T> => {
  const result: Record<string, boolean> = {};
  for (const key in obj) {
    if (obj[key] === true) {
      result[key] = true;
    }
  }
  return result as FilterTrue<T>;
};

const res = filteredObj({
  a: true,
  b: false,
  c: true,
  d: false,
});