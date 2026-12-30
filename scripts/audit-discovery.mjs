#!/usr/bin/env node
import { main } from "../modules/session-discovery/cli.mjs";

process.exitCode = await main(process.argv.slice(2));
