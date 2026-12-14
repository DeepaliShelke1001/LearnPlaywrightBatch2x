// Template literally. 

let firstname = "Deepali";
let fullname = `Hi ${firstname} Shelke`;
console.log(fullname);


let env = "staging";
env = "prod";
const userId = 12345;
const apiUrl = `https://api-${env}.tekion.com/users/${userId}`;
console.log(apiUrl);

// Logs
const testName = "Login Test";
const status = "FAILED";
const duration = 2.3;
console.log(`[${status}] ${testName} completed in ${duration}s`);


const username = "Deepali";
const role = "admin";

const payload = `{
  "user": "${username}",
  "role": "${role}",
  "timestamp": "${new Date().toISOString()}"
}`;
console.log(payload);




// Hi Deepali Shelke
// https://api-prod.tekion.com/users/12345
// [FAILED] Login Test completed in 2.3s
// {
//   "user": "Deepali",
//   "role": "admin",
//   "timestamp": "2026-12-09T04:54:34.416Z"
// }