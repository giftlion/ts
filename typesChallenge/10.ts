// implement a generic TupleToUnion<T> which covers the values of a tuple to its values union.

// For example

type Arr = ['1', '2', '3']

type TupleToUnion<Arr extends any[]> = Arr[number]

type Test = TupleToUnion<Arr>