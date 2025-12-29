// Implement TrimLeft<T> which takes an exact string type and returns a new string with the whitespace beginning removed.

// For example

type Space = " " | "\n" | "\t";
type TrimLeft<S extends string> = S extends `${Space}${infer R}`
  ? TrimLeft<R>
  : S;



type Trim<S extends string> = S extends `${Space}${infer T}` | `${infer T}${Space}` ? Trim<T> : S;

    
type trimmed = TrimLeft<"  Hello World  ">; // expected to be 'Hello World  '
type trim = Trim<"  Hello World      ">; // expected to be 'Hello World'
