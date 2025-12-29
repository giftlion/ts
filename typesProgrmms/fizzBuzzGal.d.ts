 type Eq<A, B> = B extends A ? A extends B ? "pass" : "failed" : "failed";

type Test = [
  Eq<"hello","hello">
]

type _0 = 0

// type Increment<N> = [N, "+1"]
type Increment<N> = [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31][Extract<N,number>]

type _1 = Increment<_0>;
type _2 = Increment<_1>;
type _3 = Increment<_2>;
type _4 = Increment<_3>;
type _5 = Increment<_4>;
type _6 = Increment<_5>;
type _7 = Increment<_6>;
type _8 = Increment<_7>;
type _9 = Increment<_8>;
type _10 = Increment<_9>;
type _11 = Increment<_10>;
type _12 = Increment<_11>;
type _13 = Increment<_12>;
type _14 = Increment<_13>;
type _15 = Increment<_14>;
type _16 = Increment<_15>;
type _17 = Increment<_16>;
type _18 = Increment<_17>;
type _19 = Increment<_18>;
type _20 = Increment<_19>;
type _21 = Increment<_20>;
type _22 = Increment<_21>;
type _23 = Increment<_22>;
type _24 = Increment<_23>;
type _25 = Increment<_24>;
type _26 = Increment<_25>;
type _27 = Increment<_26>;
type _28 = Increment<_27>;
type _29 = Increment<_28>;
type _30 = Increment<_29>;

type NAN = "nan"

type Decriment<N> = [NAN,0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31][Extract<N,number>]

// type Decriment<N> = N extends Increment<infer LowerNumber> ? LowerNumber : NAN

type TestDecrement = [
  Eq<Decriment<_1>,_0>,
  Eq<Decriment<_30>,_29>
]

// type Subtract<N,Amount> = {
//   amout_is_zero: N,
//   step: Subtract<Decriment<N>,Decriment<Amount>>
// }[
//   Amount extends _0 ? "amount_is_zero" : "step"
// ]

type Subtract<N, Amount> = {
  amout_is_zero: N,
  step: Subtract<Decriment<N>, Decriment<Amount>>
}[
  // Wrap the conditional index in angle brackets to make it distributive
  Amount extends infer A ? A extends _0 ? "amount_is_zero" : "step" : never
];

type TestSubtract = [
  Eq<Subtract<_3, _1>, _2>,
  Eq<Subtract<_5, _5>, _0>,
  Eq<Subtract<_10, _3>, _7>,
  Eq<Subtract<_3, _5>, NAN>
];

type DividedBy<N,Div> = {
  lt_zero: false,
  zero: true,
  step: DividedBy<Subtract<N,Div>,Div>,
}[
  N extends NAN ? "lt_zero" : N extends _0 ? "zero" : "step"
]

type DividedByTest = DividedBy<_30,_10>;

type Test_divided_by = [
  Eq<DividedBy<_30,_15>,true>,
  Eq<DividedBy<_30,_10>,true>,
  Eq<DividedBy<_15,_10>,false>
]

type DividedBy3<N> = DividedBy<N,_3>
type DividedBy5<N> = DividedBy<N,_5>

type And<A,B> = A extends true ? B extends true ? true : false : false;

type DividedBy15<N> = And<DividedBy3<N>,DividedBy5<N>>

type If<Options extends {cond: boolean, then: any, else: any}> = Options["cond"] extends true ? Options["then"] : Options["else"]

type FizzBuzzNth<N> = If<{
  cond: DividedBy15<N>,
  then: "FizzBuzz",
  else: If<{
    cond: DividedBy3<N>,
    then: "Fizz",
    else: If<{
      cond: DividedBy5<N>,
      then: "Buzz",
      else: N,
    }>
  }>
}>

type Unshift<E, Xs extends any[]> = Parameters<(e:E,...xs:Xs) => any>

 type FizzBuzz<N, Result extends any[] = []> = {
   finished: Result,
   step: FizzBuzz<
     Decriment<N>,
     Unshift<FizzBuzzNth<N>, Result>>,
  //  step: FizzBuzz<Decriment<N>, Unshift<FizzBuzz<N>,Result>>
 }[
   N extends _0 ? "finished" : "step"
 ]

type FIZZBUZZ = FizzBuzz<_16 >