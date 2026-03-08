
function latterCheker(l){
    if(l=="a"||l=="e"||l=="i"||l=="o"||l=="u"||
       l=="A"||l=="E"||l=="I"||l=="O"||l=="U")
        {
        console.log("Vowel letter")
    }
    else{
        console.log("Consonent letter")
    }
}
let l = prompt("Enter a latter here :");
latterCheker(l);