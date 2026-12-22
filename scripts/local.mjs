import {spawn} from "node:child_process";
const child=spawn(process.execPath,["node_modules/next/dist/bin/next",process.argv[2]||"dev","-H","127.0.0.1",...process.argv.slice(3)],{stdio:"inherit",env:{...process.env,SQL_LOCAL_DB:"1"}});
child.on("exit",code=>process.exit(code??1));
