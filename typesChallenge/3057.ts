// Implement the generic version of Array.push

// For example:
import type { Eq } from "../typesProgrmms/helperTypes";

type Push<Arr extends any[], E> = [...Arr, E];
type Unshift<Arr extends any[], E> = [E, ...Arr];

type TestPush = [
  Eq<Push<[1, 2], "3">[2], "3">,
  Eq<Push<["AAA", "BBB"], "CCC">[2], "CCC">,
  Eq<Unshift<["AAA", "BBB"], "CCC">[0], "CCC">,
  Eq<Unshift<["AAA", "BBB"], "CCC">[0], "CCC">,
];
