import { Prettify } from "../draft"

type AppendToObject<O extends object, K extends string, V extends any> = Prettify<{
  [Key in keyof O]: O[Key];
} & {
  [Key in K]:V
}>



type Testttt = { id: '1' }

type Result = AppendToObject<Testttt, 'value', 4> // expected to be { id: '1', value: 4 }
 