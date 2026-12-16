/**
 * In-house summaries of the curated collections: what each one actually
 * contains, and how to mine it. The link is only kept where the collection
 * itself has to be fetched.
 */
export interface AwesomeDetail {
  /** What is actually inside the collection. */
  contents: string;
  /** How to get the most out of it. */
  howto: string;
}

export const awesomeDetails: Record<string, AwesomeDetail> = {
  Pentest: {
    contents:
      "A large index of offensive tooling and reading: exploitation frameworks, payload delivery, web attack cheat sheets, privilege escalation and reporting templates.",
    howto:
      "Treat it as a map rather than a reading list. Pick a phase of the engagement, open that section, and pick one tool per task instead of installing all of them.",
  },
  "Web Hacking": {
    contents:
      "Web-specific attack notes: SQL injection patterns, XSS payloads, SSRF bypasses, IDOR walkthroughs, authentication flaws and capture-the-flag write-ups.",
    howto:
      "The write-ups are the valuable part — read one end to end, then recreate the request against your own lab. The payload lists work best when you already understand what you are sending.",
  },
  "Bug Bounty": {
    contents:
      "Platform write-ups, scope notes, triage patterns and disclosure etiquette from real bounty hunters.",
    howto:
      "Use it to learn what a well-scoped, well-evidenced report looks like. Pick a disclosed report on the same bug class you are hunting and mirror its structure.",
  },
  "Red Teaming Toolkit": {
    contents:
      "Adversary-emulation tooling, command-and-control frameworks, post-exploitation kits and infrastructure for simulating real intrusions.",
    howto:
      "Pick a technique, reproduce it in a lab with Atomic Red Team, and check whether your own detections fire. Never run these against infrastructure you do not own.",
  },
  OSINT: {
    contents:
      "Passive reconnaissance tooling and technique: search operators, email and domain discovery, username enumeration, geolocation and metadata analysis.",
    howto:
      "Start with the search-operator cheat sheets — most OSINT work is one well-constructed query. Build a small repeatable pipeline instead of running dozens of one-off tools.",
  },
  "Asset Discovery": {
    contents:
      "Techniques for finding everything an organisation exposes: subdomains, certificates, shadow IT, forgotten hosts and leaked credentials.",
    howto:
      "Work through it as an attacker's checklist against your own domain first. Any host you cannot explain is a finding worth reporting to your own team.",
  },
  Fuzzing: {
    contents:
      "Coverage-guided fuzzing tools, dictionaries, corpus building, crash triage and known fuzzing harnesses for common parsers and protocols.",
    howto:
      "Start with a tool that has a known harness for your target format — you get results in minutes instead of writing instrumentation from scratch.",
  },
  "Password Cracking": {
    contents:
      "Wordlists, rules, mask and hash-attack tooling, plus the operational side of credential testing and rate limiting.",
    howto:
      "Everything here is for accounts you own or are explicitly authorised to test. Prefer a hash you already have (offline) over anything that touches a live service.",
  },
  SecLists: {
    contents:
      "The reference wordlist collection: usernames, passwords, directories, hostnames, API endpoints, payloads and fuzzing wordlists, all organised by purpose.",
    howto:
      "Always pick the smallest list that fits the job — a 90 MB wordlist against a small site is slow, noisy and looks like an attack.",
  },
  "Social Engineering": {
    contents:
      "Phishing simulation, pretexting, OSINT-assisted lures and the defensive controls that actually stop these campaigns.",
    howto:
      "Read the defensive half as carefully as the offensive half — most of the value for a defender is in the detection and training guidance.",
  },
  "CI/CD Attacks": {
    contents:
      "Real-world build pipeline compromises: poisoned dependencies, CI configuration abuse, secret leakage and artefact tampering.",
    howto:
      "Use it as a hardening checklist for your own pipelines: lock dependencies, sign artefacts, and treat CI configuration as production code.",
  },
  "Prompt Injection": {
    contents:
      "Attack techniques against LLM applications: direct and indirect injection, tool abuse, data exfiltration via prompts and evaluation methodology.",
    howto:
      "The evaluation harnesses are the useful part — they show how to measure whether an injection succeeded rather than guessing.",
  },
  "Incident Response": {
    contents:
      "IR playbooks, checklists, forensic references, log sources and reporting templates for handling a live breach.",
    howto:
      "Adapt the checklists into your own runbook before you need it, and rehearse the first hour of response — that hour is where most mistakes happen.",
  },
  "Detection Engineering": {
    contents:
      "How to write, test and tune detections: data source selection, rule syntax, false-positive control and validation workflows.",
    howto:
      "Start from a known technique in MITRE ATT&CK, write the detection, then test it with Atomic Red Team to prove it actually fires.",
  },
  "Threat Intelligence": {
    contents:
      "Feeds, taxonomies, indicator sources, MISP-style platforms and reporting practices for turning raw indicators into decisions.",
    howto:
      "Start with one high-quality feed you can action, and define what changes when an indicator hits. Intelligence without a response path is just noise.",
  },
  "Malware Analysis": {
    contents:
      "Static and dynamic analysis workflows, sandboxing, unpacking, memory inspection and the toolchain for triage.",
    howto:
      "Triage before you detonate. Use hashes and metadata first, and only move to full dynamic analysis in an isolated sandbox.",
  },
  "Malware Persistence": {
    contents:
      "How malware maintains access: scheduled tasks, services, WMI subscriptions, startup folders, registry keys and detection for each.",
    howto:
      "Read it as a defender's checklist. For each persistence mechanism listed, verify you can detect it in your environment.",
  },
  YARA: {
    contents:
      "Rule repositories, syntax guides, performance tips, and pattern-matching techniques for malware and tool hunting.",
    howto:
      "Borrow a rule's structure, then write your own and test it against both known-bad and known-good files. An untested rule is a liability.",
  },
  Honeypots: {
    contents:
      "Deception technology: deployment patterns, token management, research datasets and how to run a honeypot without getting hammered.",
    howto:
      "Start with a single low-interaction honeypot on a spare address. Read the captured traffic — it is an excellent source of real-world attack behaviour.",
  },
  Pcaptools: {
    contents:
      "Command-line tooling for packet analysis, protocol decoding, carving files out of captures and bulk traffic processing.",
    howto:
      "Most of these work on files rather than live interfaces, which makes them safe to run on captures you have already sanitised.",
  },
  "Sec Talks": {
    contents:
      "Recorded conference talks on offensive and defensive security — technique walkthroughs, case studies and tooling deep dives.",
    howto:
      "Watch talks about a problem you are currently stuck on. The practical demos usually land better than the theory slides.",
  },
  Reversing: {
    contents:
      "Reverse engineering fundamentals: assembly, calling conventions, static and dynamic analysis, decompilation and anti-analysis tricks.",
    howto:
      "Do the beginner assembly section first. Everything else assumes you can read x86 disassembly comfortably.",
  },
  "Cyber Security University": {
    contents:
      "Degree-style security courses broken into free lectures and assignments, from networking and crypto up to web and binary exploitation.",
    howto:
      "Follow one course end to end rather than sampling many. The assignments are where the learning actually happens.",
  },
  "Cyber Skills": {
    contents:
      "Legal, deliberately vulnerable environments and platforms designed for practising offensive skills without breaking anything that matters.",
    howto:
      "Pick a platform that runs in a browser or a container, so you can reset it freely and practise aggressively without consequence.",
  },
  CTF: {
    contents:
      "CTF platforms, challenge categories, write-ups, tooling and team strategy for capture-the-flag events.",
    howto:
      "Write up every challenge you solve, even the easy ones. The write-up is where the learning is retained.",
  },
  InfoSec: {
    contents:
      "A broad index of security courses, certifications and training material across many providers.",
    howto:
      "Use it to compare curricula rather than to consume them. Pick one course per skill gap and finish it.",
  },
  "The Art of Hacking (h4cker)": {
    contents:
      "A very large reference library of security documents, cheat sheets, tutorials and course material across offensive and defensive topics.",
    howto:
      "Use it as a reference when you hit a specific unknown — the breadth is the point, not the depth. Follow the curated PDF indexes.",
  },
  "Awesome Hacking": {
    contents:
      "A broad catalogue of security tools and resources across offensive, defensive, forensics and learning categories.",
    howto:
      "Browse by category to find the tool for a specific gap, then check the dedicated list for that topic for deeper material.",
  },
  Cybersources: {
    contents:
      "A mixed bag of tools, tutorials and references, with an emphasis on breadth and on resources that are easy to miss.",
    howto:
      "Treat it as a discovery source. When you find something unfamiliar, go to its own project's documentation rather than relying on the summary.",
  },
  AppSec: {
    contents:
      "Application security reading: secure design, code review practice, threat modelling, API security and OWASP-aligned material.",
    howto:
      "Pair the reading with your own codebase — review one endpoint against the OWASP Top 10 after each article.",
  },
  DevSecOps: {
    contents:
      "How to build security into CI/CD: pipeline stages, policy as code, secret management, SBOMs and secure build practices.",
    howto:
      "Start by adding one gate to an existing pipeline (a secret scan or a dependency audit) and measure how often it catches something real.",
  },
  "Static Analysis": {
    contents:
      "Static analysis tools and linters across languages, with configuration examples and rules for security-relevant patterns.",
    howto:
      "Pick the two tools that fit your stack, wire them into CI, and fix the first ten findings before adding anything else.",
  },
  "Node.js Security": {
    contents:
      "Node-specific security guidance: dependency risk, prototype pollution, template injection, sandboxing and auditing.",
    howto:
      "The dependency and prototype-pollution sections cover the issues that actually appear in Node applications.",
  },
  "Web3 Security": {
    contents:
      "Smart contract and blockchain security material: common vulnerability classes, audit checklists, tooling and incident write-ups.",
    howto:
      "Start with the vulnerability class catalogue — reentrancy and access control are where the losses concentrate.",
  },
  "Security (general)": {
    contents:
      "A broad general-purpose security library: books, talks, courses, tools and reference documents.",
    howto:
      "Use it as a directory for a specific topic. It is too broad to read end to end.",
  },
  "Android Security": {
    contents:
      "Android internals, reverse engineering, runtime hooking, app analysis, exploitation and hardening guidance.",
    howto:
      "Start with the APK anatomy and static analysis sections before touching dynamic hooking — the terminology is dense.",
  },
  "OSX & iOS Security": {
    contents:
      "macOS and iOS internals, jailbreak research, mobile app auditing, entitlement review and exploit write-ups.",
    howto:
      "Pair the tooling list with the entitlement section; misconfigured entitlements cause more iOS issues than any exotic bug.",
  },
  "Embedded & IoT Security": {
    contents:
      "Firmware analysis, hardware hacking, protocol reverse engineering, IoT exploitation and embedded tooling.",
    howto:
      "Begin with UART and firmware extraction techniques — they are the fastest way to understand an unfamiliar device.",
  },
  "IoT & Hardware Security": {
    contents:
      "Hardware and IoT security research: chip interfaces, protocol analysis, embedded tooling and firmware reverse engineering.",
    howto:
      "Pick a device you can legally examine, and work through the bus and protocol material with it in front of you.",
  },
  "Industrial Control Systems": {
    contents:
      "ICS/SCADA security: protocol analysis, safety implications, incident case studies and monitoring guidance.",
    howto:
      "Read the safety and governance material first. Aggressive testing of OT systems can have physical consequences.",
  },
  "Cellular Hacking": {
    contents:
      "Telecom and mobile network security research: base station analysis, signalling protocols, IMSI catchers and SS7.",
    howto:
      "Start with the signalling protocol material. Nearly everything else builds on how the network identifies and locates devices.",
  },
  "Drone Hacking": {
    contents:
      "Drone and UAV security research: protocol analysis, firmware reverse engineering, radio control and geofencing bypasses.",
    howto:
      "Begin with the RF and protocol material — understanding the control link explains most of the rest.",
  },
  "Vehicle Security": {
    contents:
      "Connected car security: CAN bus analysis, OBD tooling, ECU research, V2X protocols and telematics.",
    howto:
      "CAN bus basics are the foundation. Get a simple bus log working before touching vehicle-specific tooling.",
  },
  "Real-time Communications": {
    contents:
      "VoIP, WebRTC, SIP, RTP and messaging protocol security: parsing, signalling attacks, media interception and hardening.",
    howto:
      "Start with SIP and RTP fundamentals; most real-time attacks come from misconfigured signalling, not exotic crypto breaks.",
  },
  "Mainframe Hacking": {
    contents:
      "Mainframe and z/OS security: TN3270, CICS, RACF, LPAR isolation and legacy protocol weaknesses.",
    howto:
      "Legacy protocol handling (TN3270, 3270 screens) is the skill to build first; the rest depends on it.",
  },
};
