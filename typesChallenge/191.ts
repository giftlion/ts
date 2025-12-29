


type AppendArgument<Fn, B extends boolean> = Fn extends (...a: infer A) => infer R ? (...a: [...A,B]) => R : never; 



type Fn = (a: number, b: string) => number

type Result123 = AppendArgument<Fn, boolean> 
// expected be (a: number, b: string, x: boolean) => number