// __define-ocg__: String Calculator Implementation with TDD
function add(numbers) {
  if (numbers === "") return 0;

  let delimiter = /,|\n/;

  // Check for custom delimiter like: "//;\n1;2"
  if (numbers.startsWith("//")) {
    const parts = numbers.split("\n");
    const customDelimiter = parts[0].slice(2);
    delimiter = new RegExp(customDelimiter);
    numbers = parts[1];
  }

  const parts = numbers.split(delimiter);
  const nums = parts.map(n => parseInt(n));

  const negatives = nums.filter(n => n < 0);
  if (negatives.length > 0) {
    throw new Error(`negative numbers not allowed ${negatives.join(",")}`);
  }

  return nums.reduce((sum, n) => sum + n, 0);
}

module.exports = { add };
