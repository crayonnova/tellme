#!/usr/bin/env bun

const args = process.argv.slice(2);

if (args.length === 0 || args[0] === "--help" || args[0] === "-h") {
  console.log(`tellme - a quick command tool to populate commands

Usage:
  tellme <prompt> [options]

Commands:
  help    Show this help message

Options:
  -h, --help     Show help
  -v, --version  Show version
`);
  process.exit(0);
}

if (args[0] === "--version" || args[0] === "-v") {
  const pkg = await import("./package.json", { with: { type: "json" } });
  console.log(pkg.default.version);
  process.exit(0);
}

const [command, ...rest] = args;

switch (command) {
  default:
    console.error(`Unknown command: ${command}`);
    process.exit(1);
}
