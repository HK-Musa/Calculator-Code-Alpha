const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn');
const toggle = document.getElementById('toggleMode');
const historyList = document.getElementById('historyList');
const clearHistoryBtn = document.getElementById('clearHistory');

let history = [];

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const value = btn.textContent;

    if (value === 'C') {
      display.value = '';
    } else if (value === '=') {
      try {
        let result = eval(display.value);
        history.push(`${display.value} = ${result}`);
        display.value = result;
        updateHistory();
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += value;
    }
  });
});

function updateHistory() {
  historyList.innerHTML = '';
  history.slice(-10).forEach(item => {  
    let li = document.createElement('li');
    li.textContent = item;
    historyList.appendChild(li);
  });
}


clearHistoryBtn.addEventListener('click', () => {
  history = [];
  historyList.innerHTML = '';
});


toggle.addEventListener('change', () => {
  document.body.classList.toggle('dark');
});
