// first of all there are no really enums in javascript, so when you compile them you eventually get an object (an ugly one) so dont use enums

enum Colors {
  Red = "Red",
  Green = "Green",
  Blue = "Blue",
}

function getColorName(color: Colors): string {
  return color;
}

getColorName(Colors.Red);
getColorName("Green");

enum Numbers {
  One = 1,
  Two = 2,
  Three = 3,
}

function getNumberValue(num: Numbers): number {
  return num;
}

getNumberValue(Numbers.One);
getNumberValue(2);
