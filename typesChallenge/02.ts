// Implement the built-in Omit<T, K> generic without using it.

// Constructs a type by picking all properties from T and then removing K

// For example


interface Todo {
  title: string
  description: string
  completed: boolean
}
type Union = "title" | "completed";

type Y = Exclude<Union, "completed">
type X = Omit<Todo,"title"| "completed" > 

// exclude get a union type and some of the union options and return the type without the inion options
type MyExclude<T, U> = T extends U ? never : T;

// omit using exclude by create a new union type of all the keys of the object 
type MyOmit<T, K extends keyof T> = {
  [P in MyExclude<keyof T, K>]: T[P];
}; 

type TodoPreview = MyOmit<Todo, 'description' | 'title'>

// const todo: TodoPreview = {
//   completed: false,
// }