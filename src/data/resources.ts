import type { AwesomeList, LearnResource } from "./types";
import { learnDetails } from "./learnDetail";
import { awesomeDetails } from "./awesomeDetail";

const a = (group: string, name: string, url: string, description: string): AwesomeList => ({
  group,
  name,
  url,
  description,
  /* In-house summary of what the collection contains and how to use it. */
  ...(awesomeDetails[name] ?? {}),
});

export const awesomeGroups = [
  "Offensive & Pentest",
  "Defense & Response",
  "Learning & Practice",
  "Application & Code Security",
  "Platforms & Hardware",
] as const;

export const awesomeLists: AwesomeList[] = [
  /* Offensive */
  a("Offensive & Pentest", "Pentest", "https://github.com/enaqx/awesome-pentest", "Penetration testing resources, tools and other shiny things."),
  a("Offensive & Pentest", "Web Hacking", "https://github.com/infoslack/awesome-web-hacking", "Web application security materials and write-ups."),
  a("Offensive & Pentest", "Bug Bounty", "https://github.com/djadmin/awesome-bug-bounty", "Bug bounty programs and write-ups from top hunters."),
  a("Offensive & Pentest", "Red Teaming Toolkit", "https://github.com/infosecn1nja/Red-Teaming-Toolkit", "Cutting-edge open-source tools for red teamers and threat hunters."),
  a("Offensive & Pentest", "OSINT", "https://github.com/jivoi/awesome-osint", "Open Source Intelligence tools and resources."),
  a("Offensive & Pentest", "Asset Discovery", "https://github.com/redhuntlabs/Awesome-Asset-Discovery", "Resources for the asset discovery phase of an assessment."),
  a("Offensive & Pentest", "Fuzzing", "https://github.com/secfigo/Awesome-Fuzzing", "Learn fuzzing and early exploit development."),
  a("Offensive & Pentest", "Password Cracking", "https://github.com/n0kovo/awesome-password-cracking", "Tools and resources for recovering passwords."),
  a("Offensive & Pentest", "SecLists", "https://github.com/danielmiessler/SecLists", "Lists used during security assessments."),
  a("Offensive & Pentest", "Social Engineering", "https://github.com/giuliacassara/awesome-social-engineering", "Social engineering resources for awareness and defence."),
  a("Offensive & Pentest", "CI/CD Attacks", "https://github.com/TupleType/awesome-cicd-attacks", "Offensive research on CI/CD systems and deployment pipelines."),
  a("Offensive & Pentest", "Prompt Injection", "https://github.com/Joe-B-Security/awesome-prompt-injection", "Prompt injection vulnerabilities in AI and LLM systems."),

  /* Defense */
  a("Defense & Response", "Incident Response", "https://github.com/meirwah/awesome-incident-response", "Tools for incident response."),
  a("Defense & Response", "Detection Engineering", "https://github.com/infosecB/awesome-detection-engineering", "Designing and operating detective controls."),
  a("Defense & Response", "Threat Intelligence", "https://github.com/hslatman/awesome-threat-intelligence", "Threat intelligence resources and feeds."),
  a("Defense & Response", "Malware Analysis", "https://github.com/rshipp/awesome-malware-analysis", "Malware analysis tools and resources."),
  a("Defense & Response", "Malware Persistence", "https://github.com/Karneades/awesome-malware-persistence", "Techniques adversaries use to maintain access."),
  a("Defense & Response", "YARA", "https://github.com/InQuest/awesome-yara", "YARA rules, tools and people."),
  a("Defense & Response", "Honeypots", "https://github.com/paralax/awesome-honeypots", "Honeypot resources and deployments."),
  a("Defense & Response", "Pcaptools", "https://github.com/caesar0301/awesome-pcaptools", "Tools to process network traces."),
  a("Defense & Response", "Sec Talks", "https://github.com/PaulSec/awesome-sec-talks", "Conference talks on security."),
  a("Defense & Response", "Reversing", "https://github.com/HACKE-RC/awesome-reversing", "Learn reverse engineering from the beginning."),

  /* Learning */
  a("Learning & Practice", "Cyber Security University", "https://github.com/brootware/awesome-cyber-security-university", "Free education focused on learning cybersecurity by doing."),
  a("Learning & Practice", "Cyber Skills", "https://github.com/joe-shenouda/awesome-cyber-skills", "Legal and safe hacking environments to train on."),
  a("Learning & Practice", "CTF", "https://github.com/apsdehal/awesome-ctf", "CTF frameworks, libraries and resources."),
  a("Learning & Practice", "InfoSec", "https://github.com/onlurking/awesome-infosec", "InfoSec courses and training."),
  a("Learning & Practice", "The Art of Hacking (h4cker)", "https://github.com/The-Art-of-Hacking/h4cker", "Thousands of cybersecurity references and resources."),
  a("Learning & Practice", "Awesome Hacking", "https://github.com/carpedm20/awesome-hacking", "Hacking tutorials, tools and resources."),
  a("Learning & Practice", "Cybersources", "https://github.com/bst04/CyberSources", "All types of tools and resources for cybersecurity."),

  /* AppSec */
  a("Application & Code Security", "AppSec", "https://github.com/paragonie/awesome-appsec", "Resources for learning application security."),
  a("Application & Code Security", "DevSecOps", "https://github.com/devsecops/awesome-devsecops", "DevSecOps tools from community contributions."),
  a("Application & Code Security", "Static Analysis", "https://github.com/analysis-tools-dev/static-analysis", "Static analysis tools and linters for every language."),
  a("Application & Code Security", "Node.js Security", "https://github.com/lirantal/awesome-nodejs-security", "Tools, incidents and resources around Node.js security."),
  a("Application & Code Security", "Web3 Security", "https://github.com/Anugrahsr/Awesome-web3-Security", "Web3 security materials for pentesters and hunters."),
  a("Application & Code Security", "Security (general)", "https://github.com/sbilly/awesome-security", "Software, libraries and documents about security."),

  /* Platforms */
  a("Platforms & Hardware", "Android Security", "https://github.com/ashishb/android-security-awesome", "Android security related resources."),
  a("Platforms & Hardware", "OSX & iOS Security", "https://github.com/ashishb/osx-and-ios-security-awesome", "macOS and iOS security tools."),
  a("Platforms & Hardware", "Embedded & IoT Security", "https://github.com/fkie-cad/awesome-embedded-and-iot-security", "Embedded and IoT security resources."),
  a("Platforms & Hardware", "IoT & Hardware Security", "https://github.com/kayranfatih/awesome-iot-and-hardware-security", "Tools, books and software for hardware security."),
  a("Platforms & Hardware", "Industrial Control Systems", "https://github.com/hslatman/awesome-industrial-control-system-security", "ICS security resources."),
  a("Platforms & Hardware", "Cellular Hacking", "https://github.com/W00t3k/Awesome-Cellular-Hacking", "3G/4G/5G cellular security research."),
  a("Platforms & Hardware", "Drone Hacking", "https://github.com/nicholasaleks/Awesome-Drone-Hacking", "Drone hacking tools and resources."),
  a("Platforms & Hardware", "Vehicle Security", "https://github.com/jaredthecoder/awesome-vehicle-security", "Car hacking learning resources."),
  a("Platforms & Hardware", "Real-time Communications", "https://github.com/EnableSecurity/awesome-rtc-hacking", "VoIP, WebRTC and VoLTE security."),
  a("Platforms & Hardware", "Mainframe Hacking", "https://github.com/samanL33T/Awesome-Mainframe-Hacking", "Mainframe pentesting resources."),
];

export const learnResources: LearnResource[] = [
  { name: "Python Official Tutorial", url: "https://docs.python.org/3/tutorial/", description: "The authoritative, always up-to-date introduction to the language.", type: "Course", level: "Beginner", free: true },
  { name: "Automate the Boring Stuff", url: "https://automatetheboringstuff.com", description: "Al Sweigart's legendary free book on practical Python automation.", type: "Book", level: "Beginner", free: true },
  { name: "Real Python", url: "https://realpython.com", description: "In-depth tutorials, quizzes and learning paths for every level.", type: "Course", level: "Intermediate", free: false },
  { name: "Python Cheatsheet", url: "https://www.pythoncheatsheet.org", description: "A clean quick-reference for syntax, built-ins and idioms.", type: "Cheat sheet", level: "Beginner", free: true },
  { name: "Black Hat Python", url: "https://nostarch.com/black-hat-python2E", description: "Python for pentesters and hackers: sockets, sniffers, web attacks.", type: "Book", level: "Advanced", free: false },
  { name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", description: "The standard awareness document for the most critical web app risks.", type: "Reference", level: "Beginner", free: true },
  { name: "OWASP Cheat Sheet Series", url: "https://cheatsheetseries.owasp.org", description: "Concise good-practice guides on every security topic for developers.", type: "Cheat sheet", level: "Intermediate", free: true },
  { name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", description: "Free, world-class interactive labs on web vulnerabilities.", type: "Practice", level: "Intermediate", free: true },
  { name: "TryHackMe", url: "https://tryhackme.com", description: "Guided, browser-based rooms perfect for absolute beginners.", type: "Practice", level: "Beginner", free: false },
  { name: "Hack The Box", url: "https://www.hackthebox.com", description: "Realistic machines and challenges to level up your offensive skills.", type: "Practice", level: "Advanced", free: false },
  { name: "OverTheWire Wargames", url: "https://overthewire.org/wargames/", description: "Learn Linux and security concepts through fun SSH games.", type: "Practice", level: "Beginner", free: true },
  { name: "PicoCTF", url: "https://picoctf.org", description: "Beginner-friendly capture-the-flag platform from Carnegie Mellon.", type: "Practice", level: "Beginner", free: true },
  { name: "CryptoHack", url: "https://cryptohack.org", description: "Learn modern cryptography by solving fun challenges in Python.", type: "Practice", level: "Intermediate", free: true },
  { name: "DVWA", url: "https://github.com/digininja/DVWA", description: "Damn Vulnerable Web App, a legal local target for practising attacks.", type: "Practice", level: "Beginner", free: true },
  { name: "OWASP Juice Shop", url: "https://owasp-juice-shop.herokuapp.com/#/", description: "The most modern and sophisticated insecure web application for training.", type: "Practice", level: "Intermediate", free: true },
  { name: "HackerOne Hacker101", url: "https://www.hacker101.com", description: "Free video classes and CTF for aspiring bug bounty hunters.", type: "Course", level: "Beginner", free: true },
  { name: "HackerOne Disclosed Reports", url: "https://hackerone.com/hacktivity", description: "Learn from thousands of real, publicly disclosed vulnerability reports.", type: "Reference", level: "Intermediate", free: true },
  { name: "Bugcrowd University", url: "https://www.bugcrowd.com/hackers/bugcrowd-university/", description: "Free, open-source educational content for hackers.", type: "Course", level: "Beginner", free: true },
  { name: "MITRE ATT&CK", url: "https://attack.mitre.org", description: "Tactics and techniques knowledge base used by defenders worldwide.", type: "Reference", level: "Intermediate", free: true },
  { name: "r/netsec", url: "https://www.reddit.com/r/netsec/", description: "Community-curated news and research from the infosec world.", type: "Community", level: "Intermediate", free: true },
  { name: "Python Discord", url: "https://www.pythondiscord.com", description: "Friendly 400k+ member community to ask questions and learn together.", type: "Community", level: "Beginner", free: true },
  { name: "Exploit-DB", url: "https://www.exploit-db.com", description: "Archive of public exploits and vulnerable software for researchers.", type: "Reference", level: "Advanced", free: true },
];

/** Learn resources enriched with in-house outcomes, exercises and hints. */
export const learnResourcesEnriched: LearnResource[] = learnResources.map((r) => ({
  ...r,
  ...(learnDetails[r.name] ?? {}),
}));
