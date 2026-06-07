// manipulation de chaine de caractères 
function reverseString(chaine) {
 return chaine.split("").reverse().join("")
}
console.log(reverseString("Bonsoir"));

//nombre de caractères d'une chaine de caractères
function countCharacters(chaine) {
 return chaine.length
}
console.log(countCharacters("Bonsoir"));

//majuscule premier mot
function capitalizeFirstLetter(chaine) {
 return chaine.charAt(0).toUpperCase() + chaine.slice(1);
}
console.log(capitalizeFirstLetter("bonsoir"));

//function maximum et minimum d'un tableau{
 function mathMaxMin(array) {
    return {
        max: Math.max(...array),
        min: Math.min(...array)
    }
}
console.log(mathMaxMin([1, 2, 9, 4, 5]));

//somme de tous les éléments d'un tableau
function sumArray(array) {
    return array.reduce((acc, val) => acc + val, 0);
}
console.log(sumArray([1, 2, 9, 4, 5]));

//filtrer les éléments pairs d'un tableau
function filterEvenNumbers(array) {
    return array.filter(num => num % 2 === 0);
}
console.log(filterEvenNumbers([1, 2, 9, 4, 5]));

//function mathematiques 
//factorielle d'un nombre
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;
    }
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5));

//verification si un nombre est premier
function isPrime(n) {
    if (n <= 1) return false;
    if (n <= 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) {
        if (n % i === 0 || n % (i + 2) === 0) return false;
    }
    return true;
}
console.log(isPrime(7));

//fibonacci d'un nombre
function fibonacci(n) {
    if (n <= 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
console.log(fibonacci(6));