
let operands = [],last = null;
let cleared = false;
for(let i = 0;i <10; i++){
const button = document.createElement('button');
button.classList.add('num')
button.textContent = i;
button.addEventListener('click',()=>{
    const resultDiv = document.querySelector('div[style*="display: block"]');
    if(cleared){
        resultDiv.textContent = '';
        cleared = false;
    }
    if(resultDiv.textContent === 'Result') {
        resultDiv.textContent = '';
    }
    else if (operands[operands.length - 1] === '+'||operands[operands.length - 1] === '-'||operands[operands.length - 1] === '/'||operands[operands.length - 1] === '*'){
        resultDiv.textContent = '';
    }
    resultDiv.textContent += `${i}`;
    cleared = false;
    last = 'i';
})
document.body.appendChild(button);
}
const decimal = document.createElement('button');
decimal.textContent = '.';
decimal.addEventListener('click',()=>{
const resultDiv = document.querySelector('div[style*="display: block"]');
if(resultDiv.textContent === 'Result') {
    resultDiv.textContent = '';
}
else if (operands[operands.length - 1] === '+'||operands[operands.length - 1] === '-'||operands[operands.length - 1] === '/'||operands[operands.length - 1] === '*'){
    resultDiv.textContent = '';
}
resultDiv.textContent += '.';
last = '.';
})
document.body.appendChild(decimal);
const  plus = document.createElement('button');
plus.textContent = '+';
plus.addEventListener('click',()=>{
    const resultDiv = document.querySelector('div[style*="display: block"]');
    if (resultDiv.textContent != 'Result' && last !== '=') {
        operands.push(parseFloat(resultDiv.textContent));
    }

    if(last === '+')return;
    if(operands[operands.length-1]==='+' || operands[operands.length-1]==='-' || operands[operands.length-1]==='*' || operands[operands.length-1]==='/'){
        operands.pop();
    }
    if(operands.length===3){
        compute(resultDiv);
    }
    operands.push('+');
    last = '+';
    console.log(operands);
})
document.body.appendChild(plus);
const minus = document.createElement('button');
minus.textContent = '-';
minus.addEventListener('click',()=>{
    if(last === '-')return;
    const resultDiv = document.querySelector('div[style*="display: block"]');
        if (resultDiv.textContent != 'Result' && last !== '=') {
        operands.push(parseFloat(resultDiv.textContent));
    }
    if(operands[operands.length-1]==='+' || operands[operands.length-1]==='-' || operands[operands.length-1]==='*' || operands[operands.length-1]==='/'){
        operands.pop();
    }
    if(operands.length===3){
        compute(resultDiv);
    }
    operands.push('-');
    last = '-';
})
document.body.appendChild(minus);
const mul = document.createElement('button');
mul.textContent = '*';
mul.addEventListener('click',()=>{
    if(last === '*')return;
    const resultDiv = document.querySelector('div[style*="display: block"]');
        if (resultDiv.textContent != 'Result' && last !== '=') {
        operands.push(parseFloat(resultDiv.textContent));
    }
    if(operands[operands.length-1]==='+' || operands[operands.length-1]==='-' || operands[operands.length-1]==='*' || operands[operands.length-1]==='/'){
        operands.pop();
    }
    if(operands.length===3){
        compute(resultDiv);
        //operands=[];
    }
    operands.push('*');
    last = '*';
})
document.body.appendChild(mul);
const divd = document.createElement('button');
divd.textContent = '/';
divd.addEventListener('click',()=>{
    if(last === '/')return;
    const resultDiv = document.querySelector('div[style*="display: block"]');
        if (resultDiv.textContent != 'Result' && last !== '=') {
        operands.push(parseFloat(resultDiv.textContent));
    }
    if(operands[operands.length-1]==='+' || operands[operands.length-1]==='-' || operands[operands.length-1]==='*' || operands[operands.length-1]==='/'){
        operands.pop();
    }
    if(operands.length===3){
        compute(resultDiv);
        // operands=[];
    }
    operands.push('/');
    last = '/';
})
document.body.appendChild(divd);
const equal = document.createElement('button');
equal.textContent = '=';
equal.addEventListener('click',()=>{
    const resultDiv = document.querySelector('div[style*="display: block"]');
    if(resultDiv.textContent != 'Result') {
        operands.push(parseFloat(resultDiv.textContent));
    }
    compute(resultDiv);
    cleared = true;
    last = '=';
})
document.body.appendChild(equal);
const clear = document.createElement('button');
clear.textContent = 'Clear';
clear.addEventListener('click',()=>{
    cleared = true;
    const resultDiv = document.querySelector('div[style*="display: block"]');
    resultDiv.textContent = 'Result';
    operands = [];
})
document.body.appendChild(clear);
function compute(resultDiv){
    //console.log('x');
    let res = operands[0];
    for(let i = 1;i < operands.length;i++){
        if(operands[i]==='+'){
            res+=operands[i+1];
        }
        else if (operands[i]==='-') {
            res-=operands[i+1];
        }
        else if (operands[i]==='*') {
            res*=operands[i+1];
        }
        else if (operands[i]==='/') {
            if (operands[i + 1] === 0) {
                //throw new Error("Division by zero is not allowed");
                resultDiv.textContent = 'NaN';
                res = 0;
            }
            res /= operands[i + 1];
        }
    }
    res = parseFloat(res.toFixed(2));    // numeric (not string)
    operands = [res];
    resultDiv.textContent = res.toFixed(2);

}
