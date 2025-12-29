

type ReplaceAll<
  S extends string,
  O extends string,
  R extends string,
> = S extends `${infer Start}${O}${infer End}`
  ? ReplaceAll<`${Start}${R}${End}`,O,R>
  : S;

type replaced1 = ReplaceAll<"t y p e s", " ", "">;
