//Crie uma for que mostre a tabuada escolhida pelo usúario.

let readline = require ('readline-sync')

    console.log ('  ')
let conta = readline.questionFloat ('Fale o número da tabuada que deseja: ')
    console.log ('  ')
    console.log (`Tabuada do ${conta}`)
    console.log ('  ')

for(let i = 1; i <=10; i++){
    console.log ('  ')
    console.log(`${conta} x ${i} = ${conta*i}`)
}