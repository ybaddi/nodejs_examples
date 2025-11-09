for(var i = 0; i< 10; i++) {
    if(i%2 == 0){
        console.log(i)
    }
}

for(var i = 0; i< 10; i+=2) {
        console.log(i)
}

var somme2 =  (a, b)=> {
return a + b;
}

function somme (...args) {
result = 0;
for (var i = 0; i < args.length ; i++) {
result += args[i];
}
return result;
}

console.log(somme(3,2,4));
console.log(somme(3,2,4,5));


@functionnalInterface
interface Iface{
    int some (int x,int y);
    default somme(int x, int y ){ return x+y;}
}