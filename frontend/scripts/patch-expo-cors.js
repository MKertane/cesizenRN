const fs = require('fs');

function stubCors(file) {
  if (!fs.existsSync(file)) return false;
  fs.writeFileSync(file, `"use strict";
Object.defineProperty(exports,"__esModule",{value:true});
function createCorsMiddleware(){ /* PATCHED_SKIP_CORS */ return function(_req,_res,next){ return next(); }; }
exports.createCorsMiddleware=createCorsMiddleware;
exports.default=createCorsMiddleware;
`);
  console.log("[patched]", file);
  return true;
}

function killCall(file) {
  if (!fs.existsSync(file)) return false;
  let code = fs.readFileSync(file, "utf8");
  code = code.replace(
    /replaceMiddlewareWith\(\s*middleware\s*,\s*securityHeadersMiddleware\s*,\s*[^)]+\)/,
    "/* PATCHED_BYPASS_CORS_CALL */ securityHeadersMiddleware"
  );
  fs.writeFileSync(file, code);
  console.log("[patched]", file);
  return true;
}

const corsTargets = [
  "node_modules/@expo/cli/build/src/start/server/middleware/CorsMiddleware.js",
  "node_modules/expo/node_modules/@expo/cli/build/src/start/server/middleware/CorsMiddleware.js",
];

const callTargets = [
  "node_modules/@expo/cli/build/src/start/server/metro/instantiateMetro.js",
  "node_modules/expo/node_modules/@expo/cli/build/src/start/server/metro/instantiateMetro.js",
];

corsTargets.forEach(stubCors);
callTargets.forEach(killCall);
