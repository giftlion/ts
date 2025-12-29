


type Absolute<N extends number> = `${N}` extends `-${infer Rest}` ? Rest : `${N}`



type Test1Q = -1000
type Result111 = Absolute<Test1Q> // expected to be "100"