
const btn1 = document.getElementById('myButton1');
const btn2 = document.getElementById('myButton2');
const codeDisplay = document.getElementById('code-display');

let color1 = "#8E1D28";
let color2 = "#566392";

const updateGradient = () => {
  const gradient = `linear-gradient(to right, ${color1}, ${color2})`;
  document.body.style.background = gradient;
  codeDisplay.innerText = `background-image: ${gradient};`;
};

const hexValues = "0123456789ABCDEF";
const getRandomHex = () => {
  let color = "#";
  for(let i=0; i<6; i++) {
    color += hexValues[Math.floor(Math.random() * 16)];
  }
  return color;
};

myButton1.addEventListener('click', () => {
  color1 = getRandomHex();
  myButton1.innerText = color1;
  myButton1.style.backgroundColor = color1;
  updateGradient();
});

myButton2.addEventListener('click', () => {
  color2 = getRandomHex();
  myButton2.innerText = color2;
  myButton2.style.backgroundColor = color2;
  updateGradient();
});