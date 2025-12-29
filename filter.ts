const arr = [1, 2, undefined, null];


const filteredArrA = arr.filter(Boolean);
// const filteredArrA: (number | null | undefined)[]

const filteredArrB = arr.filter((item) => typeof item === 'number');
// const filteredArrB: number[]
