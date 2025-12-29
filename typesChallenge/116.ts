// Implement Replace<S, From, To> which replace the string From with To once in the given string S

// For example

type INF<S extends string, W extends string> = S extends `${W}${infer R}`
  ? R
  : W;

type INF1 = INF<"hello world", "hello">;
type INF2 = INF<"hello world", "world">;

type Replace<
  O extends string,
  W extends string,
  NW extends string,
> = O extends `${infer S}${W}${infer E}` ? `${S}${NW}${E}` : O;

type replaced = Replace<"types are fun!", "fun", "awesome">; // expected to be 'types are awesome!'
