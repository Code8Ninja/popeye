import type { LearnResource } from "./types";

/**
 * In-house learning content. Each resource gets an outcome (what you can do
 * afterwards), a hands-on exercise, and a "when you get stuck" hint.
 */
export const learnDetails: Record<
  string,
  Pick<LearnResource, "outcome" | "exercise" | "stuck" | "notes">
> = {
  "Python Official Tutorial": {
    outcome:
      "Read and write idiomatic Python: control flow, functions, modules, classes and the standard library. This is the vocabulary everything else is built on.",
    exercise:
      "Write a script that reads a directory of files, prints each file's size and extension, and groups them by extension. Keep it under 40 lines using a dict comprehension.",
    stuck:
      "Skim section 5 (data structures) and 7 (input/output) first — they answer most day-to-day questions. Come back to chapters 9–12 when you need classes.",
    notes: [
      "The tutorial is organised so that everything depends only on what came before it. The order that matters most: numbers and strings → lists and dictionaries → control flow → functions → modules → classes → standard library.",
      "Two ideas carry the whole language. First, everything is an object with a type, and the type decides which methods exist. Second, indentation is the block syntax — four spaces, always, never a mix of tabs and spaces.",
      "When you finish, the " + "Library Reference" + " is the tool to keep open. You will not memorise it, and nobody does. You learn to look things up in under thirty seconds.",
    ],
  },
  "Automate the Boring Stuff": {
    outcome:
      "Automate real desk work: files, spreadsheets, PDFs, email, web scraping and scheduling — the things that quietly eat an afternoon every week.",
    exercise:
      "Automate one thing you actually do daily. Start with the spreadsheet chapter and build a script that merges two CSVs and flags the rows that differ.",
    stuck:
      "Chapter 6 (CSV) and chapter 9 (files) cover the highest-value ground. If the shell feels unfamiliar, skim the " + "os.system" + " section once and move on.",
    notes: [
      "The premise is that if a task is described as " + "manual, repetitive and predictable" + ", it should not be manual. Most office work qualifies, which is why this book keeps paying back the time you spend on it.",
      "The chapters follow a deliberate progression: Python basics → flow control → functions → data structures → files → CSV and spreadsheets → PDFs → email and web → scheduling and GUI automation. Skipping ahead is fine once you have chapters 1–5.",
      "The spreadsheets chapter is the highest-yield single lesson in the book. Reading and writing an .xlsx is a twenty-line script with openpyxl, and it replaces an hour of copy-paste every single time.",
    ],
  },
  "Real Python": {
    outcome:
      "Write production-quality Python: virtual environments, packaging, typing, testing and the idioms experienced Python developers actually use.",
    exercise:
      "Take any script from this site's script library and package it properly: add a pyproject.toml, entry point and one pytest test. Install it with pip install -e .",
    stuck:
      "Start with the " + "Environment management" + " and " + "Writing maintainable code" + " paths. The tutorials are long — read the intro, skim the middle, do the exercises.",
    notes: [
      "The tutorials are written as complete projects rather than toy snippets, so you see how the pieces fit in code that has to survive contact with other people.",
      "The four ideas that separate working scripts from maintainable ones: use a virtual environment for every project, pin your dependencies, add type hints to function signatures, and test the logic that would be expensive to get wrong.",
      "Packaging is the part most people skip and most regret skipping. A project with a pyproject.toml and an entry point installs with pip install . and exposes a real command — that is the difference between a script you run and a tool you ship.",
    ],
  },
  "Python Cheatsheet": {
    outcome:
      "Stop forgetting syntax. One page covering every builtin, comprehension, string method and slice you reach for daily.",
    exercise:
      "Print the cheat sheet and cover the bottom half. Work through it until you can fill in the gaps from memory — then uncover it and check.",
    stuck:
      "Use it as a reference, not a textbook. Bookmark the two pages you use most (usually " + "strings" + " and " + "lists/dicts" + ") and ignore the rest.",
    notes: [
      "Keep this open in a second tab rather than trying to learn it. The goal is not recall, it is a thirty-second lookup.",
      "The sections you will actually use: list/dict/set comprehensions, the string methods, the slice syntax, the formatting mini-language, and the itertools and functools staples.",
      "Two gotchas worth memorising because they cause real bugs: a slice never mutates the original list, and dict.get(key, default) returns a default instead of raising — use it when a missing key is genuinely fine.",
    ],
  },
  "Black Hat Python": {
    outcome:
      "Build your own security tooling: sockets, sniffers, keyloggers, web scrapers and custom payloads — written by you, not copied.",
    exercise:
      "Write a raw socket server and client in Python. Then extend it so the server can execute one command and return the output.",
    stuck:
      "The socket chapter is the foundation for everything after it. Get chapter 2 working on localhost before touching anything further.",
    notes: [
      "The chapters build on each other: sockets → networking → shellcode and ctypes → hooking and PE analysis → web and mobile attacks → command and control.",
      "Everything in the book targets Windows by default. On Linux, swap the Windows API calls for ctypes bindings to libc, and expect to read the chapter differently.",
      "The ethical line matters more here than in any other resource on this page. Build these tools to test systems you own or are explicitly authorised to test, and to understand what an attacker can reach.",
    ],
  },
  "OWASP Top 10": {
    outcome:
      "Recognise and fix the ten categories of web vulnerability behind most real breaches — injection, broken access control, SSRF, and the rest.",
    exercise:
      "Take one Flask or FastAPI app and check it against all ten categories. Write the vulnerability down and the fix beside it.",
    stuck:
      "Start with A01 (broken access control) and A03 (injection). They cause the most damage and the fixes are the most reusable.",
    notes: [
      "The list is risk-ranked, not novelty-ranked. A01 broken access control is first because it is still the most common serious flaw — an endpoint that checks who you are but not whether you may touch this specific object.",
      "The three that account for the bulk of real damage: broken access control (IDOR everywhere), cryptographic failures (plaintext passwords, no TLS), and injection (SQL, OS command, LDAP, template).",
      "A quick self-check for any endpoint: can I read someone else's object by changing an ID? Is every query parameterised? Is every input validated on the server side? Can I make the app call an internal URL on my behalf?",
    ],
  },
  "OWASP Cheat Sheet Series": {
    outcome:
      "Get the correct, reviewed guidance for one specific security topic at a time — input validation, session management, logging, CSRF, XSS and more.",
    exercise:
      "Pick the cheat sheet for the control you are implementing and turn its " + "do" + " and " + "don't" + " list into a checklist for your own codebase.",
    stuck:
      "Use it while writing code, not after. Reading the cheat sheet for input validation before you write the validation saves a rewrite later.",
    notes: [
      "Each cheat sheet answers one question completely: what the attack is, how to prevent it, and what a safe implementation looks like in the major languages.",
      "The ones worth reading early: Input Validation, XSS Prevention, CSRF Prevention, Logging, Authentication, Authorisation, REST Security, and Secrets Management.",
      "The " + "don't" + " lists are the most valuable part in practice. Most security bugs are not exotic — they are a missing check that a careful reader would have caught in thirty seconds.",
    ],
  },
  "PortSwigger Web Security Academy": {
    outcome:
      "Learn web vulnerabilities by exploiting them yourself, in a safe sandbox — SQLi, XSS, SSRF, access control, deserialisation and more, at your own pace.",
    exercise:
      "Complete every lab in one topic category, then write up your three best requests and explain exactly why the app was vulnerable.",
    stuck:
      "Do the " + "apprentice" + " labs first in each category, read the solution only after a real attempt, and note what the vulnerability looked like in the request.",
  },
  TryHackMe: {
    outcome:
      "Get hands-on with a guided room on a real machine — learn the shape of a real engagement, from initial access to privilege escalation, with hints when you are stuck.",
    exercise:
      "Do the " + "Pre-Security" + " and " + "Introduction to Cyber Security" + " paths, then attempt one Easy room unaided.",
    stuck:
      "Use the room's questions and hints before searching elsewhere — the questions tell you what to look for. Answers without a write-up do not stick.",
  },
  "Hack The Box": {
    outcome:
      "Solve realistic, harder machines the way a professional would — enumerate, exploit, pivot and escalate, under time pressure.",
    exercise:
      "Pick a retired " + "Starting Point" + " machine and document your full attack path with every command you ran.",
    stuck:
      "When stuck, go back to enumeration rather than the exploit — most unsolved boxes need more recon, not a better exploit.",
  },
  "OverTheWire Wargames": {
    outcome:
 "Get genuinely comfortable on a Linux shell — pipes, redirection, permissions, SSH and text processing — by solving puzzles that only get solved in the terminal.",
    exercise:
      "Finish the Bandit and the wargames beginner levels without copy-pasting the walkthrough.",
    stuck:
      "Read the man page of the command you do not understand (`man less`, `man grep`). Knowing the flags is the actual skill being built here.",
  },
  PicoCTF: {
    outcome:
      "Solve beginner capture-the-flag challenges across forensics, crypto, web and binary categories, learning the shape of each problem type.",
    exercise:
      "Complete all the " + "beginner" + " challenges in the forensics and crypto categories and write a one-paragraph write-up for each.",
    stuck:
      "Use the hint and the challenge's category tag. Most PicoCTF problems are a single trick once you know which trick.",
  },
  CryptoHack: {
    outcome:
 "Learn cryptography by solving problems — the attacks on classical ciphers, hashes, RSA and block ciphers, in a browser-based sandbox with an auto-checker.",
    exercise:
      "Complete every level in the " + "Introductory" + " and " + "General" + " categories, then write your own working SHA-256 in pure Python.",
    stuck:
      "Read the challenge's hint and the theory blurb before the challenge. The blurb often contains the exact vulnerability to exploit.",
  },
  DVWA: {
    outcome:
      "Practise exploitation against a deliberately vulnerable PHP app on your own machine — SQLi, XSS, file inclusion, command injection and file upload.",
    exercise:
      "Run it at " + "low" + " security level and complete every module. Then switch to " + "medium" + " and redo the ones that still work.",
    stuck:
      "Use the " + "View source" + " and " + "Application Security" + " help links at the bottom of each page — they hint at the intended vulnerability.",
  },
  "OWASP Juice Shop": {
    outcome:
      "Practise against a modern, deliberately vulnerable single-page app that behaves like a real one, with a scoring system and hints built in.",
    exercise:
      "Score at least 20 stars using the challenge list, and read the solution for each one you solved.",
    stuck:
      "Work in order of difficulty and use the built-in hint button — it points at the general area, not the answer.",
  },
  "HackerOne Hacker101": {
    outcome:
 "Understand how bug bounty works end to end — scope, the testing methodology, what makes a good report, and how triage decides what gets paid.",
    exercise:
      "Write a full report for a bug you find in a public bug bounty programme, using the HackerOne report template.",
    stuck:
      "The " + "Hunting for bugs" + " and " + "Writing a report" + " modules are the important ones. The video lessons can be watched at 1.5x.",
    notes: [
      "The mindshift a bounty teaches: you are not looking for " + "a hack" + ", you are looking for a reproducible proof that a specific control fails. That framing changes what you report.",
      "A report that gets paid almost always contains: what the asset is, exactly what you did in numbered steps, the raw request and response, the impact written in business terms, and a remediation suggestion.",
      "Triage reads hundreds of reports a day. Lead with impact, keep it reproducible, include one request/response pair, and never bury the proof at the bottom.",
    ],
  },
  "HackerOne Disclosed Reports": {
    outcome:
      "Learn from thousands of real, publicly disclosed vulnerability reports — how they were found, how they were rated, and how they were fixed.",
    exercise:
      "Read ten reports in one category and write down the pattern each tester used to find the bug.",
    stuck:
      "Filter by the same vulnerability type and read the " + "Timeline" + " section — it shows exactly which request revealed the flaw.",
    notes: [
      "Disclosed reports are the closest thing to a public corpus of real vulnerability write-ups. The pattern repeated across thousands of them is that the bugs are boring, not exotic.",
      "Most discovered bugs live in three places: access control on a single endpoint, input that reaches a database or a shell, and business logic that never checked the second step.",
      "Read them backwards too: look at the timeline to see what the tester tried before the successful request, then note which enumeration step actually mattered.",
    ],
  },
  "Bugcrowd University": {
    outcome:
      "Free, structured courses on web, mobile and API security testing, with the methodology behind each class of bug.",
    exercise:
      "Work through one full course and apply its methodology to a deliberately vulnerable app you host locally.",
    stuck:
      "Start with the web application security course; it is the most complete and the others assume it.",
    notes: [
      "The web application security course is the core: it covers the vulnerability classes, the reconnaissance that finds them, and the reporting expectations, in that order.",
      "The methodology is more valuable than any individual technique, because techniques get patched and methodology keeps working. Learn to build a test plan, then work through it systematically.",
      "When a course is done, immediately apply it to one lab application and write a report for every finding, even the low-severity ones. Reporting practice is where the learning consolidates.",
    ],
  },
  "MITRE ATT&CK": {
    outcome:
      "Map real attacker behaviour onto a shared vocabulary, so you can talk about detection, hardening and incident response precisely.",
    exercise:
      "Take one technique from the matrix and find the atomic tests that verify a defender would detect it.",
    stuck:
      "Use the matrix view rather than the raw list. Start with the tactics you already understand and work outward.",
    notes: [
      "The matrix has two axes. Tactics are the why — the objectives an attacker pursues, from initial access through execution, persistence, privilege escalation, defence evasion, credential access, discovery, lateral movement, collection, command and control, exfiltration and impact. Techniques are the how.",
      "Each technique lists the procedures that real groups have used to achieve it. That is what makes it useful for defenders: you can test whether your logging would actually reveal the behaviour.",
      "For detection work, the pattern is: pick a technique, find the data source that would capture it, write the rule, then validate with Atomic Red Team so you know it fires rather than assumes it.",
    ],
  },
  "r/netsec": {
    outcome:
      "Keep up with what practitioners are actually finding and discussing — new CVEs, tooling releases and write-ups as they happen.",
    exercise:
      "Pick one recent high-impact CVE discussion, read the linked write-up, and reproduce the check on a lab machine.",
    stuck:
      "Search before posting, and include the exact tool version and output. Good questions get answered fast.",
    notes: [
      "The signal-to-noise ratio is high because the moderation is strict and the posters are mostly practitioners rather than marketers. Tools like " + "DevSecOps" + " and vulnerability scanners get posted daily.",
      "The recurring format is an advisory drop: affected versions, a proof-of-concept query, and detection guidance. These threads are often faster than a vendor advisory.",
      "What to take from it: the newest CVE write-ups, the tool releases worth trying, and the discussions where people argue about a mitigation in practice rather than in theory.",
    ],
  },
  "Python Discord": {
    outcome:
      "Get unstuck on a specific Python problem quickly from people who answer daily, plus job boards and community projects.",
    exercise:
      "Answer one question that you know the answer to. The fastest way to learn a language is to explain it.",
    stuck:
      "Post a minimal reproducible example — the bot pins the channel for that format, and it makes questions far easier to answer.",
    notes: [
      "The community is split into channels by topic, so you can drop into the one matching your problem instead of posting into a general channel and hoping.",
      "Questions that get fast answers have the same four parts: the code, the full traceback, what you expected, and what happened instead. Missing the traceback is the single biggest cause of delay.",
      "Beyond questions, the server hosts a jobs board, a code review channel, and community project channels where you can join something small and learn in company.",
    ],
  },
  "Exploit-DB": {
    outcome:
      "Look up real-world exploits and proof-of-concept code by CVE, so you can study how a published vulnerability actually gets weaponised.",
    exercise:
      "Pick one CVE with a published exploit, run the PoC in an isolated lab, and write up what each line does.",
    stuck:
      "Search by CVE rather than by product name, and check the platform tags — most entries are for a specific architecture.",
    notes: [
      "Each entry is a standalone proof of concept: a shell script, a Python file or a binary, tagged by CVE, product, platform and type.",
      "The fastest way to read them is as documentation, not as an attack plan. Load the PoC in a text editor, trace the syscalls, and note where the unvalidated input reaches the dangerous call.",
      "Check the platform tags before you try anything — a Windows PoC on Linux will simply fail, and the entry dates tell you whether the product is still affected today.",
    ],
  },
};

/**
 * Learn resources that are software or files you have to fetch to use them.
 * Only these keep an outbound link — everything else is written up in-house
 * on the page.
 */
export const downloadResources = new Set([
  "DVWA",
  "OWASP Juice Shop",
  "Exploit-DB",
]);

/**
 * Learn resources whose hands-on exercise has to run inside a hosted lab
 * environment. You cannot complete the exercise anywhere else, so these keep
 * a link as well.
 */
export const labResources = new Set([
  "PortSwigger Web Security Academy",
  "TryHackMe",
  "Hack The Box",
  "PicoCTF",
  "CryptoHack",
  "OverTheWire Wargames",
]);
