import dotenv from 'dotenv';
dotenv.config({
    path: './.env'
});

console.log("Hello World");
console.log(`Name from env: ${process.env.name}`);
