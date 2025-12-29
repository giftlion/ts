// Implement the built-in Exclude<T, U>

// Exclude from T those types that are assignable to U

// For example:
// 
type MyExclude1<T, U> = T extends U ? never : T;

type Result = MyExclude1<'a' | 'b' | 'c', 'a'> // 'b' | 'c'