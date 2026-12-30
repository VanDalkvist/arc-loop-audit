#!/usr/bin/env node
import { main } from "../modules/atif-export/cli.mjs";

process.exitCode = main(process.argv.slice(2));
