// const obj = {
//     name:'Alice',
//     greet: function(){console.log(this.name)}
// }

// const f = obj.greet
// f() //undefined
// obj.greet() // Alice
// f.call(obj) //Alice
// f.apply(obj) //Alice
// const res = f.bind(obj)
// res() //AliceC



// let solve = (mp1, mp2) => {
//     let keys1 = Object.keys(mp1)
//     let keys2 = Object.keys(mp2)
    
//     let result = {}
//     for(let i =0; i<keys1.length; i++){
//         let res = mp1[keys1[i]];
//         if(keys1[i] in mp2){
//             if(typeof mp2[keys1[i]] === 'object'){
//                 res = solve(mp1[keys1[i]], mp2[keys1[i]]);
//             }
//             else res+=mp2[keys1[i]];
//         }
//         result[keys1[i]] = res;
//     }
//     for(let i =0; i<keys2.length; i++){
//         let res = mp2[keys2[i]];
//         if(keys2[i] in result) continue;
//         result[keys2[i]] = res;
//     }
    
//     return result;
// }

// mp1 = {a: 1, b: 2, c: 3, d: {e: {g: 1}}}
// mp2 = {b: 3, f: 8, d: {e: {g: 2}}}

// console.log(solve(mp1, mp2));




// function debounce(fun, delay){
//     let timerId;

//     return function (...args){
//         clearTimeout(timerId);
//         timerId = setTimeout(() => fun(...args), delay);
//     }
// }

// const fun = (query) => {
//     console.log(`serching fot: ${query}`);
// }
// const handleSearch = debounce(fun, 2000)

// handleSearch('s');
// handleSearch('sr');
// handleSearch('srq');
// setTimeout(() => {
//     console.log("srqwf written")
//     handleSearch('srqwf')}
// , 3000);
// setTimeout(() => {
//     console.log("srqw written")
//     handleSearch('srqw')}
// , 6000);



// implement throatling




const apicalled = (val) =>{
    console.log(`Hi i called for ${val}`)
}

const throatling = function (fun, delay){
    let lastTime = 0
    
    return function (...args){
        const currTime = Date.now()
        if(delay+lastTime <= currTime){
            fun(...args)
            lastTime = currTime
        }
    }
}

// const debaunce = (fun, delay) =>{
//     let timerId;
//     return (...args) =>{
//         clearTimeout(timerId)
//         timerId = setTimeout(() =>{
//             fun(...args)
//         }, delay)
//     }
// }


// const apicall = debaunce(apicalled, 1000)
const apicall = throatling(apicalled, 3000)

apicall("q")
apicall("aq")
setTimeout(() => apicall("aaq"), 5000)
setTimeout(() => apicall("aajkq"), 8000)