let a = 6

function factorial (number){
    let arr = Array.from(Array(number+1).keys( ))
    // console.log(arr.slice(1,))
    let c = arr.slice(1,).reduce((a,b)=> a*b)
    //     return a*b
    // })
    return c

    // console.log(c)
}

console.log(factorial(a)) 

console.log(factorial(8))

function facfor(number){
    let fac = 1;
    for (let i = 1; i <= number; i++) {
        fac *= i;
    }
    return fac;
}

console.log(facfor(10))
console.log(facfor(9))