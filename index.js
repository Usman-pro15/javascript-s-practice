function hello(){
    console.log ("hello");
}
// After creating a function then call within javaScript folder
hello();

function name(){
    console.log(["usman","ali","yaman","sudais"]);
}
name();
function sum(){
    let a = 5;
    let b = 5;
    let sum = a+b;
    console.log("The sum = ",sum);
}
sum();
// voting system
function voting(){
    let age = 18;
    if(age>=18){
        console.log("You can vote b/c your age is >= 18");
    }
    else{
        console.log("Not eligalbe for voting");
    }
};
voting();
// Take age as an input from user to check vote condition
function vote(){
    let age ;
    age = prompt("enter your age here :");
    if(age>=18){
        console.log("You can vote ");
    }
    else{
        console.log("You are not elligable for vote");
    }
};
vote();
// numbers from 1 to 5
function numbers1To5(){
    for (let i=0; i<=5; i++){
        console.log(i);
    }
};
numbers1To5();
