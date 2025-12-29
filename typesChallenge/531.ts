import { StringToTuple } from "./298";

type StringToUnion<S extends string> = StringToTuple<S>[number];

type Tes = "123";
type Result = StringToUnion<Tes>; // expected to be "1" | "2" | "3"
