const numbers = [
  [42,14,51],
  [32,86,58],
  [44,13,99],
];

for (let abobus = 0; abobus < numbers.length; abobus++) {
  for (let start = 0; start < numbers[abobus].length; start++) {


    console.log(`${abobus + 1} ${start + 1} = ${numbers[abobus][start]}`);
  }
}
