const os = require('node:os');

const platform = os.platform();
const arch = os.arch();
const hostname = os.hostname();
const uptime = os.uptime();
const freemem = os.freemem();
const totalmem = os.totalmem();
const cpus = os.cpus();
const networkInterfaces = os.networkInterfaces();
const homedir = os.homedir();
const tmpdir = os.tmpdir();

console.log(platform, "platform");
console.log(arch, "arch");
console.log(hostname, "hostname");
console.log(uptime, "uptime");
console.log(freemem, "freemem");
console.log(totalmem, "totalmem");
console.log(cpus, "cpus");
console.log(networkInterfaces, "networkInterfaces");
console.log(homedir, "homedir");
console.log(tmpdir, "tmpdir");