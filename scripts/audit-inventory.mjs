#!/usr/bin/env node
import { main } from "../modules/change-inventory/cli.mjs";

process.exitCode = main(process.argv.slice(2));
