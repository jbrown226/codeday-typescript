const fizzBuzz = (num: number): string => {
    if (num % 3 == 0 && num % 5 == 0) {
        return `${num} fizzbuzz`;
    }

    if (num % 3 != 0 && num % 5 == 0) {
        return `${num} buzz`;
    }

    if (num % 3 == 0 && num % 5 != 0) {
        return `${num} fizz`;
    }

    return num.toString(); 
};

for (let num = 100; num >= 1; num--) {
    console.log(fizzBuzz(num));
}
