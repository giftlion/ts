
  export type StringToTuple<S extends string, Arr extends string[] = []> = S extends `${infer A}${infer Rest}` ? StringToTuple<Rest,[...Arr,A]> : Arr

type Arrr = StringToTuple<"aaaa">

type Len<S extends string> = StringToTuple<S>["length"]

type Literal = "aaaa"

type ResultLen = Len<Literal>
