#!/usr/bin/env node
import { main } from "../modules/toolchain/index.mjs";

process.exitCode = main(process.argv.slice(2));
