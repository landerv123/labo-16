let calculate = (num1, num2, callback) => {
  let sum = num1 + num2;
  callback(sum);
};

function output(sum) {
  console.log(`de som is: ${sum}`);
}

calculate(5, 7, output);
