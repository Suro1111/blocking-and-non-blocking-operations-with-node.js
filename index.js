import fs from "fs";

//* Sync

// const data = fs.readFileSync("./text.txt", "utf-8");
// console.log(data);

// console.log("File loaded");
// console.log("continue...");



//* Async
fs.readFile("./text.txt", "utf-8", (err, data) => {
  if (!err) {
    console.log("File loaded");
  }
});

console.log("continue...");
