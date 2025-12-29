

type Arrrr = [[[1]], [2], 3, [[[4]]]];

type ZZZ = Arrrr extends [infer A,...infer R] ? R : never 

type Flatten<Arr extends any[], New extends any[] = []> = Arr extends [
  infer F,
  ...infer R,
]
  ? F extends any[]
    ? Flatten<[...F,...R],New>
    : Flatten<[...R],[...New,F]>
  : New;

type flatten = Flatten<[1, 2, [3, 4], [[[5]]]]>; // [1, 2, 3, 4, 5]
