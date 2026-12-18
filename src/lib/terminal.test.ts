import assert from "node:assert/strict";
import test from "node:test";
import { exec, suggest } from "./terminal.ts";

const root = { cwd: [] };

test("ls hides dotfiles until -la, and long listings name the owner", () => {
  const plain = exec(root, "ls");
  assert.equal(plain.output.some((line) => line.includes(".flag")), false);
  assert.equal(plain.output.includes("."), false);
  const all = exec(root, "ls -la").output;
  assert.ok(all.some((line) => line.includes(".flag.txt") && line.includes("zigh") && line.includes("Dec 12 2026")));
  assert.ok(all.some((line) => line.endsWith("  .")));
  assert.ok(all.some((line) => line.endsWith("  ..")));
  assert.equal(all.filter((line) => line.includes(".flag.txt")).length, 1);
  const long = exec(root, "ls -l").output;
  assert.ok(long.some((line) => line.endsWith("  .")));
  assert.equal(long.some((line) => line.includes(".flag")), false);
});

test("hidden files live in one place and find understands paths", () => {
  const flag = exec(root, "cat .flag.txt");
  assert.ok(flag.output.some((line) => line.includes("zighsecdev@gmail.com")));
  const found = exec(root, "find flag").output;
  const paths = new Set(found.map((line) => line.split(": ")[0]));
  assert.equal(paths.size, 1);
  assert.equal(found.some((line) => line.includes(".hidden")), false);
  const listed = exec(root, "find .").output;
  assert.ok(listed.some((line) => line === "./.flag.txt"));
  assert.ok(listed.some((line) => line === "./skills/cybersecurity.txt"));
  const named = exec(root, "find . -name .flag.txt").output;
  assert.deepEqual(named, ["./.flag.txt"]);
  const nested = exec(root, "find skills -name cybersecurity.txt").output;
  assert.deepEqual(nested, ["skills/cybersecurity.txt"]);
  const rootNamed = exec(root, "find / -name .flag.txt").output;
  assert.deepEqual(rootNamed, ["/.flag.txt"]);
  const rootFind = exec(root, "find /").output;
  assert.ok(rootFind.some((line) => line === "/about.txt"));
  assert.equal(exec(root, "find -z").output[0].includes("unknown option"), true);
});

test("cat, grep, and unknown flags", () => {
  const both = exec(root, "cat about.txt contact.txt").output.join("\n");
  assert.match(both, /Golden Gate University/);
  assert.match(both, /zighsecdev@gmail.com/);
  assert.match(exec(root, "grep -i pentest").output.join("\n"), /pentesting/i);
  assert.match(exec(root, "whoami --foo").output[0], /unknown option/);
  assert.match(exec(root, "ls -z").output[0], /unknown option/);
  assert.equal(exec(root, "open resume").open, "/resume.pdf");
  assert.equal(exec(root, "open links").open, "/links");
  assert.equal(exec(root, "open projects").open, "/#projects");
});

test("whoami, skills, and contact stay on the public record", () => {
  const who = exec(root, "whoami --verbose").output.join("\n");
  assert.match(who, /January 2027/);
  assert.match(who, /6\+ years/);
  const deep = exec(root, "skills --deep").output;
  assert.ok(deep.includes(""));
  assert.match(deep.join("\n"), /Nmap/);
  assert.match(deep.join("\n"), /Not prior agency work/);
  const contact = exec(root, "contact").output.join("\n");
  assert.match(contact, /zighsecdev@gmail.com/);
  assert.doesNotMatch(contact, /753-2018/);
});

test("help lists ls flags and content stays professional", () => {
  const help = exec(root, "help").output;
  assert.match(help.join("\n"), /-lah/);
  assert.match(help[help.length - 1], /ls -la/);
  const dump = [
    exec(root, "cat about.txt").output,
    exec(root, "cat education.txt").output,
    exec(root, "cat military/awards.txt").output,
    exec(root, "cat military/execution.txt").output,
    exec(root, "cat .why-hire-me").output,
    exec(root, "cat .methodology").output,
    exec(root, "cat .dev-angle").output,
    exec(root, "cat .career-roadmap").output,
    exec(root, "resume").output,
  ]
    .flat()
    .join("\n");
  assert.match(dump, /Marine Corps Good Conduct Medal/);
  assert.match(dump, /Marksman Pistol Qualification Badge/);
  assert.doesNotMatch(dump, /Security\+/);
  assert.doesNotMatch(dump, /\b(Lance Corporal|Sergeant|disability|VA rating)\b/);
});

test("tab completes commands, flags, and visible paths", () => {
  assert.equal(suggest(root.cwd, "who").next, "whoami");
  assert.equal(suggest(root.cwd, "whoami --v").next, "whoami --verbose");
  assert.equal(suggest(root.cwd, "cat ab").next, "cat about.txt");
  assert.equal(suggest(root.cwd, "cat .f").next, "cat .flag.txt");
  const plain = suggest(root.cwd, "ls ");
  assert.equal(plain.options.some((option) => option.startsWith(".")), false);
});
