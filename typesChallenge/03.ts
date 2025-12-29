// Implement the built-in Pick<T, K> generic without using it.

// Constructs a type by picking the set of properties K from T

// For example:


type MyExtract<T,U> = T extends U ? T : never;

type MyPick<T, K extends keyof T> = {
  [P in MyExtract<keyof T, K>]: T[K];
} 

interface Todo {
  title: string
  description: string
  completed: boolean
}

type TodoPreview1 = MyPick<Todo, 'title' | 'completed'>
