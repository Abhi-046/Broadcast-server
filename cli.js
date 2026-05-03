#!/usr/bin/env node
import { exec } from "child_process";

const cmd = process.argv[2];

if (cmd === "start") {
  exec("node server/server.js", (err, stdout) => {
    if (err) console.error(err);
    console.log(stdout);
  });
} else {
  console.log("Usage:");
  console.log("broadcast-server start");
}