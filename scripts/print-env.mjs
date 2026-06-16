import { cwd, env, argv } from 'node:process';

console.log(`label: ${argv[2] ?? ''}`);
console.log(`cwd: ${cwd()}`);
console.log(`npm_package_name: ${env.npm_package_name ?? 'undefined'}`);
console.log(`npm_lifecycle_event: ${env.npm_lifecycle_event ?? 'undefined'}`);
