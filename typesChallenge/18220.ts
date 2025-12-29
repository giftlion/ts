// // Implement the type Filter<T, Predicate>. Here T is an array, and Predicate is a primitive type or a union of primitive types. The result should be an array that contains only those elements whose types are included in Predicate.

type Filter<
  Words extends any[],
  Pre extends string | number,
  New extends any[] = [],
> = Words extends [infer Word, ...infer Rest]
  ? Contain<Word, Pre> extends true
    ? Filter<Rest, Pre, [...New, Word]>
    : Filter<Rest, Pre, New>
  : New;

type Contain<
  W extends any,
  C extends string | number,
> = W extends `${infer S}${C}${infer E}` ? true : false;

type Con = Contain<"APPLE", "AP">;

type Arrayy = ["APPLE", "BANNA", "LEMON"];

type TestFilter1 = Filter<Arrayy, "A">; //  ["APPLE", "BANNA"]
type TestFilter2 = Filter<Arrayy, "NN">; // ["BANNA"]
type TestFilter3 = Filter<Arrayy, "MO">; // ["LEMON"]


