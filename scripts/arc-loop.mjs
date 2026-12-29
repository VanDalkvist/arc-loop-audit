#!/usr/bin/env node
import { main } from "../modules/toolchain/cli.mjs";

process.exitCode = main(process.argv.slice(2));
