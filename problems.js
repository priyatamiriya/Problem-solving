students = [
 { name: 'John', age: 17 },
 { name: 'Jane', age: 19 },
 { name: 'Jack', age: 18 },
];

var arr=students.map((i)=>({...i,isadult:(i.age>17)?true:false}));
console.log(arr)





// const books = [
//  { title: 'Book A', author: 'Author 1' },
//  { title: 'Book B', author: 'Author 2' },
//  { title: 'Book C', author: 'Author 3' },
// ];
// console.log(books.findIndex((i)=>i.title=="Book C"))  





// const employees = [
//  { name: 'Alice', salary: 50000 },
//  { name: 'Bob', salary: 60000 },
//  { name: 'Charlie', salary: 40000 },
// ];

// var n=employees.filter((i)=>i.salary>=50000).sort((a,b)=>a.name.localeCompare(b.name)).map((e)=>e.name)
// console.log(n)




// movies = [
//  { movieName: 'Movie A', movieHero: 'Hero A', movieGenre: 'Action', releaseDate: '2020-01-15' },
//  { movieName: 'Movie B', movieHero: 'Hero B', movieGenre: 'Drama', releaseDate: '2019-06-10' },
//  { movieName: 'Movie C', movieHero: 'Hero C', movieGenre: 'Comedy', releaseDate: '2021-12-25'},
//  { movieName: 'Movie D', movieHero: 'Hero D', movieGenre: 'Horror', releaseDate: '2018-04-05'},
// ];
// console.log(movies.sort((a,b)=>new Date(a.releaseDate)-new Date(b.releaseDate)))







// const obj = { a: 1, b: 2, c: 3, d: 4 };
// var o1=["a","b","e"]
// function value(obj,o1){
//     let a={};
//     for(let i of o1){
//         if (i in obj){
//             a[i]=obj[i]; 
//         }
//     }
//     return a;
// }   
// var f=value(obj,o1)
// console.log(f)  