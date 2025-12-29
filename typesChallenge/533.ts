// Implement the JavaScript Array.concat function in the type system. A type takes the two arguments. The output should be a new array that includes inputs in ltr order

// For example:

type Concat<A extends any[], B extends any[]> = [...A,...B]


type ConcatResult1 = Concat<[1], [2]> 
type ConcatResult2 = Concat<[1,2,3,4], [2]> 
