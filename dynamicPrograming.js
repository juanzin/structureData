function fibonnaci(n) {
    if (n <= 1) {
        return n;
    }
    return fibonnaci(n - 1) + fibonnaci(n - 2);
}
// main
console.log(fibonnaci(5));
