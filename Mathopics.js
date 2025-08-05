

const pick = (arr)=> {
    return arr[Math.floor(Math.random() * arr.length)]
}

const random = (min, max) => {
    return Math.floor(Math.random() * (max - min + 1)) + min
}

const isValid = (s)=> Number.isFinite(eval(s))

const generate = (ops, length, min=0, max=9) => {
    let expression = ""
    for (let i = 0; i < length; i++) {
        expression += random(min, max)
        if (i < length - 1) {
            expression += pick(ops)
        }
    }
    return expression
}

const getFirstValid = (ops, length, min, max) => {
    let expression = generate(ops, length, min, max)
    while (!isValid(expression)) {
        expression = generate(ops, length, min, max)
    }
    return expression
}

const solve = (expression) => {
    return(Math.round(eval(expression)*100)/100)
}

const createFakeAnswer = (real) => {
    const isInteger = Number.isInteger(real);
    if (isInteger) {
        const len = real.toString().length;
        const min = Math.pow(10, len - 1);
        const max = min * 10; 
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }else{
        const len = Math.round(real).toString().length;
        const min = Math.pow(10, len + 1);
        const max = min * 10;
        return (Math.floor(Math.random() * (max - min + 1)) + min)/100;
    }
}

const questions = [] ;

const newQuestion = (ops, length, min, max, fakeAnswerCount) => {
    const exp = getFirstValid(ops, length, min, max);
    const result = solve(exp);
    const isInteger = Number.isInteger(result);
    const fakeAnswers = [];
    for (let i = 0; i < fakeAnswerCount; i++) {
        fakeAnswers.push(createFakeAnswer(result));
    }

    return {exp, result, isInteger, length, fakeAnswers}
}

for (let i = 0; i < 10; i++) {
    questions.push(newQuestion(["+", "-", "*", "/"], 6, 0, 9,4))
}

