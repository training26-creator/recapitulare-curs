// 1. Variabile, tipul de variabile si de date
// let, const
let nume = 'Radu';
let varsta = 27;
let areMasina = true;

// key: value
const persoana = {
    nume: "Radu",
    varsta: 26,
    areMasina: true
}
persoana.nume = 'Ioana';


// console.log('buna ziua', nume)
// nume = 'Andrei'

function addTwo(a, b) {
    return a + b;
}


console.log('buna ziua Nr2', persoana)

// Tipuri de date in JS
// number
// string
// boolean true | false
// null
// undefined
// function
// object

// tipuri date primitive
// number
// string
// boolean
// null
// undefined

// tipuri date complexe
// object
// function



// 2. structuri repet
const optiuni = [1, 5, 6, 3, 2, 10, 20];

// console.log('1234'.length, [].length)

// for (let iteratie = 0; iteratie < optiuni.length; iteratie++) {

//     // if 
//     if (optiuni[iteratie] > 3) {
//         console.log('buna ziua', optiuni[iteratie])
//     }
// }

optiuni.forEach((optiune) => {
    if (optiune > 3) {
        console.log('forEach', optiune)
    }
})

// const optiuniMod = optiuni.map((optiune) => {
//     return `${optiune} buna`
// })

// .filter
// .find

const optiuniMod = optiuni.filter((optiune) => {
    return optiune > 3
})

const gasit = optiuni.find((optiune) => {
    return optiune === 90;
})

console.log(gasit, 'gasit')


// 3. structuri decizionale
// 4. partea practica