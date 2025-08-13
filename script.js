function append(value) {
  const display = document.getElementById('display');
  if (value === 'pi') value = Math.PI.toFixed(8);
  else if (value === 'e') value = Math.E.toFixed(8);
  display.value += value;
}

function clearDisplay() {
  document.getElementById('display').value = '';
}

function deleteChar() {
  const display = document.getElementById('display');
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const display = document.getElementById('display');
  let expression = display.value;

  // Replace operators and functions with JS equivalents
  expression = expression.replace(/sin\(/g, 'Math.sin(');
  expression = expression.replace(/cos\(/g, 'Math.cos(');
  expression = expression.replace(/tan\(/g, 'Math.tan(');
  expression = expression.replace(/log\(/g, 'Math.log10(');
  expression = expression.replace(/sqrt\(/g, 'Math.sqrt(');
  expression = expression.replace(/\^/g, '**');

  try {
    const result = eval(expression);
    display.value = result;
  } catch (e) {
    display.value = 'Error';
  }
}
