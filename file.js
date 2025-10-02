const fs = require('fs');


// fs.writeFileSync('./test.txt', "Hello World" );


// fs.writeFile('./test.txt', "Hi! Async", (err) =>{});

// const result = fs.readFileSync('./contacts.txt', "utf-8")
// console.log(result);

// fs.readFile("./contacts.txt", "utf-8", (err, result) => {
// if(err) {
//     console.log('Error', err)
// } else {
// console.log(result);
// }
// });

fs.appendFileSync("./test.txt", `${Date.now()} Hey There\n`);

// fs.cpSync("./contacts.txt", "./copy.txt");

// fs.unlinkSync("./copy.txt");
console.log(fs.statSync("./test.txt"));
fs.mkdirSync("my-docss/a/b", { recursive: true});



