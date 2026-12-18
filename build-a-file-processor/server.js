// Starter file — add your code here
const fs = require('fs');
const fsPromises = require('fs/promises')
const crypto = require('crypto')
const os = require('os')
const path = require('path')
// console.log(fs);

const data = fs.readFileSync('assets/poem.txt',{encoding: 'utf8'});
console.log(data);

fs.readFile('assets/poem.txt',{encoding: 'utf8'},(err,data) => {
    console.log(data);
})

async function main() {
    const data = await fsPromises.readFile('assets/poem.txt',{encoding: 'utf8'});
    console.log(data);
}
// main();

fs.writeFileSync('assets/output.txt','Hello, freeCodeCamp!')
fs.appendFileSync('assets/output.txt','\n My Name is Nishant')

const exist = fs.existsSync('assets/output.txt')
console.log(exist)

const entries = fs.readdirSync('assets')
console.log(entries)

const buf = Buffer.from('Hello, Node!')
console.log(buf.toString('hex'))
console.log(buf.toString('base64'))

const buf2 = Buffer.alloc(8,0xff)
console.log(buf2)

const decoded = Buffer.from('ZnJlZUNvZGVDYW1w','base64').toString('utf8')
console.log(decoded)


// Crypto
console.log('\n')
const hash = crypto.createHash('sha256').update('freeCodeCamp!').digest('hex');
console.log(hash)

const random =  crypto.randomBytes(16).toString('hex')
console.log(random)

const id = crypto.randomUUID();
console.log(id)

// OS
console.log('\n' + os.platform());
console.log(os.arch())
console.log(os.hostname())
console.log(os.totalmem())
console.log(os.freemem())

console.log(os.cpus().length)

// Path
console.log('\n')
const filePath = path.join(__dirname,'assets','poem.txt')
console.log(filePath)
console.log(path.basename(filePath)) // the last portion of a path (the filename)
console.log(path.dirname(filePath)) // - the directory portion of a path
console.log(path.extname(filePath)) 

console.log(path.join("assets", "..", "server.js")); 
// assets/../server.js → assets/../server.js (relative)
console.log(path.resolve("assets", "..", "server.js")); 
// /absolute/path/to/server.js
console.log(path.parse(filePath))


// Process
console.log('\n' + ' ------ Process ---------')
console.log(process.version)
console.log(process.platform)
console.log(process.env.NODE_ENV)
console.log(process.argv)
// add
process.stdout.write('Hello from stdout\n')
process.stderr.write('Hello from stderr\n')

// Readable
console.log('\n -------- ReadAble -------')
const readable = fs.createReadStream("assets/poem.txt", { encoding: "utf8" });

/* readable.on("data", (chunk) => {
  console.log(chunk);
});

readable.on("end", () => {
  console.log("Done reading");
}); */

const writable = fs.createWriteStream("assets/stream-output.txt");
/* writable.write("First chunk\n");
writable.write("Second chunk\n");
writable.end(); */
readable.pipe(writable);