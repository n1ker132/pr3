//1
function random(min, max) {
    return min + Math.random() * (max - min);
}

alert(random(1, 5));
alert(random(1, 5));
alert(random(1, 5));

//2
function isPrime(n) {
    if (n <= 1) {
        return false;
    }

    for (let i = 2; i < n; i++) {
        if (n % i === 0) {
            return false;
        }
    }

    return true;
}

console.log(isPrime(17)); // true
console.log(isPrime(15)); // false

//3
function recursiveSum(n) {
    if (n === 0) {
        return 0;
    }

    if (n > 0) {
        return n + recursiveSum(n - 1);
    }

    return n + recursiveSum(n + 1);
}

console.log(recursiveSum(5));  // 15
console.log(recursiveSum(-3)); // -6