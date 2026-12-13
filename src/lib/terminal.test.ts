import assert from "node:assert/strict";
import test from "node:test";
import { exec, suggest } from "./terminal.ts";

const root = { cwd: [] };

test("ls hides dotfiles until -la", () => {
  const plain = exec(root, "ls");
  assert.equal(plain.output.some((line) => line.includes(".flag")), false);
  assert.ok(plain.output.some((line) => line.includes("skills")));
  const all = exec(root, "ls -la");
  assert.ok(all.output.some((line) => line.includes(".flag.txt")));
  assert.ok(all.output.some((line) => line.includes(".hidden/")));
});

test("hidden files can be read and searched", () => {
  const flag = exec(root, "cat .flag.txt");
  assert.ok(flag.output.some((line) => line.includes("zghaykub@gmail.com")));
  assert.ok(flag.output.some((line) => line.includes("FLAG{")));
  const found = exec(root, "find flag");
  assert.ok(found.output.some((line) => line.includes(".flag.txt")));
  assert.ok(found.output.some((line) => line.includes(".hidden/flag.txt")));
  const awards = exec(root, "grep awards");
  assert.ok(awards.output.some((line) => line.includes("military/awards.txt")));
});

test("cd, pwd, and tree -a stay inside the professional tree", () => {
  const next = exec(root, "cd .hidden");
  assert.deepEqual(next.state.cwd, [".hidden"]);
  const listed = exec(next.state, "ls");
  assert.ok(listed.output.some((line) => line.includes("flag.txt")));
  assert.equal(exec(next.state, "pwd").output[0], "~/.hidden");
  const tree = exec(root, "tree -a").output.join("\n");
  assert.match(tree, /\.hidden\//);
  assert.match(tree, /cybersecurity\.txt/);
});

test("whoami, skills, and contact stay on the public record", () => {
  const who = exec(root, "whoami --verbose").output.join("\n");
  assert.match(who, /January 2027/);
  assert.match(who, /Starting/);
  const deep = exec(root, "skills --deep").output.join("\n");
  assert.match(deep, /Nmap/);
  assert.match(deep, /Not prior agency work/);
  const contact = exec(root, "contact").output.join("\n");
  assert.match(contact, /zghaykub@gmail.com/);
  assert.match(contact, /github\.com\/TreeNuts24/);
  assert.doesNotMatch(contact, /rountreecuster@gmail/);
});

test("help ends with the discovery hint and content stays professional", () => {
  const help = exec(root, "help").output;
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
  assert.doesNotMatch(dump, /\b(Lance|Corporal|Sergeant|disability|VA rating)\b/);
  assert.equal((dump.match(/January 2027/g) ?? []).length > 0, true);
});

test("tab completes commands, flags, and visible paths", () => {
  assert.equal(suggest(root.cwd, "who").next, "whoami");
  assert.equal(suggest(root.cwd, "whoami --v").next, "whoami --verbose");
  assert.equal(suggest(root.cwd, "cat ab").next, "cat about.txt");
  assert.equal(suggest(root.cwd, "cat .f").next, "cat .flag.txt");
  const visible = suggest(root.cwd, "cat .");
  assert.equal(visible.options.some((option) => option.startsWith(".")), true);
  const plain = suggest(root.cwd, "ls ");
  assert.equal(plain.options.some((option) => option.startsWith(".")), false);
});
