

type Union1 = "A" | "B" | "C";

type UnionToUnionOfZeroAryFunctionTypes<FiniteUnion> =
  FiniteUnion extends unknown ? () => FiniteUnion : never;

type S = UnionToUnionOfZeroAryFunctionTypes<Union1>
  
type Permutation<U> = U;

type perm = Permutation<"A" | "B" | "C">;
