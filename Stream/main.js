// 1. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// • Input Example: "./big.txt"
// • Output Example: log each chunk

// const path = require('path');
// const fs = require('fs');
// const filePath = path.resolve('./big.txt');
// const readStream = fs.createReadStream(filePath, { encoding: 'utf8'});

// readStream.on('data', (chunk) => {
//   console.log('Received chunk:', chunk);
// });

//---------------------------------------------------

// 2. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// • Input Example: "./source.txt", "./dest.txt"
// • Output Example: File copied using streams

// const path = require('path');
// const fs = require('fs');
// const sourcePath = path.resolve('./source.txt');
// const destPath = path.resolve('./dest.txt');

// const readStream = fs.createReadStream(sourcePath);
// const writSream = fs.createWriteStream(destPath);

// readStream.on("data", (chunk) => {
//     writSream.write(chunk);
// })

// readStream.on("end", () => {
//     console.log("File copied using streams");
// });

//---------------------------------------------------

// 3. Create a pipeline that reads a file, compresses it, and writes it to another file. (0.5 Grade)
// • Input Example: "./data.txt", "./data.txt.gz"

// const {createGzip} = require('zlib');
// const path = require('path');
// const fs = require('fs');
// const filePath = path.resolve('./data.txt');
// const gzipPath = path.resolve('./data.txt.gz');

// const readStream = fs.createReadStream(filePath)
// const writeStream = fs.createWriteStream(gzipPath);
// const zip = createGzip();
// readStream.pipe(zip).pipe(writeStream);

// writeStream.on("finish", () => {
//     console.log("File compressed successfully");
// })
