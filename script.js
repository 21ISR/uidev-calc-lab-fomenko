const buttonss = document.querySelectorAll('.button')
const disple = document.querySelector('.display')

let currentExpression = '';
function handleButton(button) {
  const value = button.target.textContent;
  if (value === '='){
    if (disple.innerHTML.includes('%')) {
      const prok = disple.innerHTML.split('%')
      currentExpression = eval(prok[0] * prok[1 / 100])
      disple.innerHTML = currentExpression
    } else if (currentExpression === '0+0') {
      currentExpression = ''
      disple.innerHTML = 'Запрещено'
    } else {
      let resul = eval(disple.innerHTML.replaceAll("×", "*").replaceAll("÷", "/").replaceAll("−", "-"))
      console.log(resul)
      disple.innerHTML = resul
      currentExpression = resul
    }
  } else if (value === "%") {
    currentExpression = eval(disple.innerHTML) + "%"
    disple.innerHTML = currentExpression
  } else if (value === 'AC') {
    console.log("Очистка выполнена")
  }
}