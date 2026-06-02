const fs = require("fs");

// Reading File

// fs.readFile("note.txt", "utf8", (err, data) => {
//   if (err) throw err;
//   console.log("File content:", data);
// });
// console.log("I am from index.js");

// try {
//   const data = fs.readFileSync("note.txt", "utf8");
//   console.log(data);
// } catch (error) {
//   throw error;
// }

// console.log("I am from index.js");

//Writing File

// fs.writeFile("output.txt", "Hello Bangladesh!", (err) => {
//   if (err) throw err;
//   console.log("File written successfully");
// });

// fs.writeFileSync("output.txt", "Hello Zoom!");

// Appending Files

// fs.appendFile("outputs.txt", "\nNew Line Added", (err) => {
//   if (err) throw err;

//   console.log("Content Appended!");
// });

// Deleting Files

// fs.unlink("notes.txt", (err) => {
//   if (err) throw err;
//   console.log("File Deleted!");
// });

// fs.unlinkSync("note.txt");

// Renaming Files

// fs.rename("newfile.txt", "note.txt", (err) => {
//   if (err) throw err;
//   console.log("File rename successfully...");
// });
// fs.renameSync("note.txt", "newfile.txt");
//Checking File existence

const fileName = "note.txt";
fs.access(fileName, fs.constants.F_OK, (err) => {
  if (err) {
    console.log("File does not exist.");
  } else {
    // console.log("file exists");
    const data = fs.readFileSync(fileName, "utf8");
    console.log(data);
  }
});
