/*
Excercise - 9 Create a faulty calculator using JavaScript

This faulty calculator does following:->
1. It takes 2 numbers as input from user
2. It performs wrong operations as follows:

+ ---> -
* ---> +
- ---> /
/ ---> **

3. It performs wrong operation 10% of the time
*/

n = Math.random()
function calc(a,b,op) {
    if(n<0.1){
        if(op=="+"){
            return a-b
        }

        else if(op=="*"){
            return a+b
        }

        else if(op=="-"){
            return a/b
        }

        else if(op=="/"){
            return a**b
        }

    }

    else{
        if(op=="+"){
            return a+b
        }

        else if(op=="*"){
            return a*b
        }

        else if(op=="-"){
            return a-b
        }

        else if(op=="/"){
            return a/b
        }
    }
}

x = calc(1,1,"+")
console.log(x)