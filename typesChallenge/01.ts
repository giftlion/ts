// Implement the built-in ReturnType<T> generic without using it.

// For example

const fn = (v: boolean) => {
  if (v)
    return 1
  else
    return 2
}

type MyReturnType<F> = F extends (...a: infer A) => infer R ? R : never;  ;

type a = MyReturnType<typeof fn> // should be "1 | 2"

