import type { Tool } from "./types";
import { toolDetails } from "./toolsDetail";

const t = (
  name: string,
  url: string,
  category: string,
  description: string,
  tags: string[],
  opts: Partial<Tool> = {}
): Tool => ({
  name,
  url,
  category,
  description,
  tags,
  free: true,
  /* Merge the in-house cheat-sheet for this tool (install / example / pitfalls). */
  ...toolDetails[name],
  ...opts,
});

export const toolCategories = [
  "Python Libraries",
  "Dev Productivity",
  "Recon & OSINT",
  "Web App Security",
  "Network & Traffic",
  "Exploitation & Red Team",
  "Password & Crypto",
  "Reverse Engineering & Forensics",
  "SAST / SCA / Secrets",
  "Cloud, Container & IaC",
] as const;

export const tools: Tool[] = [
  /* ───── Python libraries ───── */
  t("Requests", "https://github.com/psf/requests", "Python Libraries", "The human-friendly HTTP library. The foundation of most Python automation and API scripts.", ["http", "api"], { lang: "Python", featured: true }),
  t("HTTPX", "https://github.com/encode/httpx", "Python Libraries", "Next-generation HTTP client with async support and HTTP/2. Drop-in upgrade from requests.", ["async", "http2"], { lang: "Python" }),
  t("Rich", "https://github.com/Textualize/rich", "Python Libraries", "Beautiful tables, progress bars, syntax highlighting and tracebacks in the terminal.", ["terminal", "ui"], { lang: "Python", featured: true }),
  t("Typer", "https://github.com/fastapi/typer", "Python Libraries", "Build great CLIs from type hints. Auto-completion and help text for free.", ["cli"], { lang: "Python" }),
  t("Textual", "https://github.com/Textualize/textual", "Python Libraries", "Rapid application framework to build modern TUIs that also run in the browser.", ["tui", "ui"], { lang: "Python" }),
  t("Pandas", "https://github.com/pandas-dev/pandas", "Python Libraries", "Powerful data analysis toolkit for tabular data: clean, merge, group and export.", ["data", "excel"], { lang: "Python", featured: true }),
  t("Polars", "https://github.com/pola-rs/polars", "Python Libraries", "Blazingly fast DataFrame library written in Rust, ideal for big CSV workloads.", ["data", "rust"], { lang: "Python" }),
  t("Playwright", "https://github.com/microsoft/playwright-python", "Python Libraries", "Reliable browser automation for Chromium, Firefox and WebKit. Best-in-class scraping and testing.", ["browser", "automation"], { lang: "Python" }),
  t("BeautifulSoup", "https://www.crummy.com/software/BeautifulSoup/", "Python Libraries", "Parse HTML and XML and extract data using simple, forgiving selectors.", ["scraping"], { lang: "Python" }),
  t("Scrapy", "https://github.com/scrapy/scrapy", "Python Libraries", "Fast high-level web crawling framework for large scraping projects.", ["crawler"], { lang: "Python" }),
  t("Watchdog", "https://github.com/gorakhargosh/watchdog", "Python Libraries", "Monitor file system events and trigger actions when files change.", ["filesystem", "events"], { lang: "Python" }),
  t("schedule", "https://github.com/dbader/schedule", "Python Libraries", "Human-friendly job scheduling: schedule.every().day.at('10:30').do(job).", ["cron", "automation"], { lang: "Python" }),
  t("Pillow", "https://github.com/python-pillow/Pillow", "Python Libraries", "The friendly PIL fork for opening, editing and converting images.", ["images"], { lang: "Python" }),
  t("Pydantic", "https://github.com/pydantic/pydantic", "Python Libraries", "Data validation using Python type hints. Rock-solid config and API models.", ["validation"], { lang: "Python" }),
  t("Scapy", "https://github.com/secdev/scapy", "Python Libraries", "Craft, send, sniff and dissect network packets interactively in Python.", ["packets", "security"], { lang: "Python", featured: true }),
  t("Pwntools", "https://github.com/Gallopsled/pwntools", "Python Libraries", "CTF framework and exploit development library. The standard for binary exploitation challenges.", ["ctf", "exploit"], { lang: "Python" }),
  t("Impacket", "https://github.com/fortra/impacket", "Python Libraries", "Collection of Python classes for working with network protocols such as SMB and Kerberos.", ["windows", "protocols"], { lang: "Python" }),
  t("Cryptography", "https://github.com/pyca/cryptography", "Python Libraries", "The standard Python library for modern cryptographic recipes and primitives.", ["crypto"], { lang: "Python" }),

  /* ───── Dev productivity ───── */
  t("uv", "https://github.com/astral-sh/uv", "Dev Productivity", "Extremely fast Python package and project manager written in Rust. Replaces pip, venv, pipx and more.", ["packaging", "fast"], { lang: "Rust", featured: true }),
  t("Ruff", "https://github.com/astral-sh/ruff", "Dev Productivity", "Lightning-fast Python linter and formatter, 10-100x faster than the alternatives.", ["lint", "format"], { lang: "Rust", featured: true }),
  t("pytest", "https://github.com/pytest-dev/pytest", "Dev Productivity", "The most popular Python testing framework: simple tests, powerful fixtures.", ["testing"], { lang: "Python" }),
  t("pre-commit", "https://github.com/pre-commit/pre-commit", "Dev Productivity", "Manage git hooks to lint, format and scan secrets before each commit.", ["git", "quality"], { lang: "Python" }),
  t("pipx", "https://github.com/pypa/pipx", "Dev Productivity", "Install and run Python CLI apps in isolated environments.", ["packaging"], { lang: "Python" }),
  t("Jupyter", "https://github.com/jupyterlab/jupyterlab", "Dev Productivity", "Interactive notebooks for exploration, data science and teaching.", ["notebook", "data"], { lang: "Python" }),
  t("mypy", "https://github.com/python/mypy", "Dev Productivity", "Optional static type checker that finds bugs before you run the code.", ["types"], { lang: "Python" }),
  t("Marimo", "https://github.com/marimo-team/marimo", "Dev Productivity", "Reactive Python notebook that is reproducible, git-friendly and deployable as an app.", ["notebook"], { lang: "Python" }),

  /* ───── Recon & OSINT ───── */
  t("Nmap", "https://nmap.org", "Recon & OSINT", "The gold standard network scanner for host discovery, service and OS detection.", ["scanner", "network"], { lang: "C++", featured: true }),
  t("Amass", "https://github.com/owasp-amass/amass", "Recon & OSINT", "In-depth attack surface mapping and external asset discovery by OWASP.", ["subdomains", "asm"], { lang: "Go" }),
  t("Subfinder", "https://github.com/projectdiscovery/subfinder", "Recon & OSINT", "Fast passive subdomain enumeration tool from ProjectDiscovery.", ["subdomains"], { lang: "Go" }),
  t("httpx", "https://github.com/projectdiscovery/httpx", "Recon & OSINT", "Fast multi-purpose HTTP toolkit to probe live hosts and fingerprint technologies.", ["probing"], { lang: "Go" }),
  t("theHarvester", "https://github.com/laramies/theHarvester", "Recon & OSINT", "Gather emails, names, subdomains and IPs from public sources.", ["osint", "email"], { lang: "Python" }),
  t("Recon-ng", "https://github.com/lanmaster53/recon-ng", "Recon & OSINT", "Full-featured web reconnaissance framework with a Metasploit-like interface.", ["framework", "osint"], { lang: "Python" }),
  t("Shodan", "https://www.shodan.io", "Recon & OSINT", "Search engine for Internet-connected devices. Free tier and Python API available.", ["search", "iot"], { free: false }),
  t("SpiderFoot", "https://github.com/smicallef/spiderfoot", "Recon & OSINT", "Automated OSINT collection with 200+ modules and a web UI.", ["osint", "automation"], { lang: "Python" }),
  t("Sherlock", "https://github.com/sherlock-project/sherlock", "Recon & OSINT", "Hunt down social media accounts by username across 400+ sites.", ["osint", "username"], { lang: "Python" }),
  t("Maltego", "https://www.maltego.com", "Recon & OSINT", "Graph-based link analysis for investigations. Community edition is free.", ["graph", "investigation"], { free: false }),

  /* ───── Web app security ───── */
  t("Burp Suite", "https://portswigger.net/burp/communitydownload", "Web App Security", "The industry-standard web proxy and scanner. Community edition is free.", ["proxy", "bug bounty"], { lang: "Java", featured: true }),
  t("OWASP ZAP", "https://www.zaproxy.org", "Web App Security", "Free, open-source web application scanner and intercepting proxy with an API.", ["dast", "proxy"], { lang: "Java", featured: true }),
  t("Nuclei", "https://github.com/projectdiscovery/nuclei", "Web App Security", "Template-based vulnerability scanner with thousands of community-written checks.", ["scanner", "templates"], { lang: "Go", featured: true }),
  t("ffuf", "https://github.com/ffuf/ffuf", "Web App Security", "Blazing fast web fuzzer for directories, parameters and virtual hosts.", ["fuzzing"], { lang: "Go" }),
  t("Gobuster", "https://github.com/OJ/gobuster", "Web App Security", "Directory, DNS and vhost brute-forcing tool.", ["bruteforce"], { lang: "Go" }),
  t("sqlmap", "https://github.com/sqlmapproject/sqlmap", "Web App Security", "Automatic SQL injection detection and database takeover tool.", ["sqli"], { lang: "Python" }),
  t("Nikto", "https://github.com/sullo/nikto", "Web App Security", "Classic web server scanner that tests for dangerous files and outdated software.", ["scanner"], { lang: "Perl" }),
  t("WPScan", "https://github.com/wpscanteam/wpscan", "Web App Security", "WordPress vulnerability scanner for core, plugins and themes.", ["cms", "wordpress"], { lang: "Ruby" }),
  t("Caido", "https://caido.io", "Web App Security", "Modern lightweight web security auditing toolkit, a fresh alternative to Burp.", ["proxy"], { lang: "Rust", free: false }),
  t("mitmproxy", "https://github.com/mitmproxy/mitmproxy", "Web App Security", "Interactive HTTPS proxy with a scripting API in Python. Great for debugging apps.", ["proxy", "scripting"], { lang: "Python" }),

  /* ───── Network & traffic ───── */
  t("Wireshark", "https://www.wireshark.org", "Network & Traffic", "The world's foremost network protocol analyzer for deep packet inspection.", ["packets", "analysis"], { lang: "C", featured: true }),
  t("tcpdump", "https://www.tcpdump.org", "Network & Traffic", "Powerful command-line packet analyzer. Ubiquitous on every Unix box.", ["packets", "cli"], { lang: "C" }),
  t("Zeek", "https://zeek.org", "Network & Traffic", "Powerful network analysis framework focused on high-level security monitoring.", ["nsm", "ids"], { lang: "C++" }),
  t("Suricata", "https://suricata.io", "Network & Traffic", "High-performance network IDS, IPS and network security monitoring engine.", ["ids", "ips"], { lang: "C" }),
  t("Aircrack-ng", "https://www.aircrack-ng.org", "Network & Traffic", "Complete suite for assessing Wi-Fi network security. Use only on your own networks.", ["wifi"], { lang: "C" }),
  t("Bettercap", "https://github.com/bettercap/bettercap", "Network & Traffic", "Swiss army knife for network attacks and monitoring (Wi-Fi, BLE, MITM).", ["mitm"], { lang: "Go" }),

  /* ───── Exploitation & red team ───── */
  t("Metasploit", "https://github.com/rapid7/metasploit-framework", "Exploitation & Red Team", "The world's most used penetration testing framework with thousands of modules.", ["framework", "exploit"], { lang: "Ruby", featured: true }),
  t("Kali Linux", "https://www.kali.org", "Exploitation & Red Team", "Debian-based distro preloaded with 600+ penetration testing tools.", ["distro"], { lang: "OS" }),
  t("Sliver", "https://github.com/BishopFox/sliver", "Exploitation & Red Team", "Open-source cross-platform adversary emulation / red team framework.", ["c2", "red team"], { lang: "Go" }),
  t("BloodHound", "https://github.com/SpecterOps/BloodHound", "Exploitation & Red Team", "Reveals hidden attack paths in Active Directory using graph theory.", ["active directory"], { lang: "Go" }),
  t("Atomic Red Team", "https://github.com/redcanaryco/atomic-red-team", "Exploitation & Red Team", "Small, portable tests mapped to MITRE ATT&CK for validating detections.", ["mitre", "detection"], { lang: "YAML" }),
  t("MITRE ATT&CK", "https://attack.mitre.org", "Exploitation & Red Team", "Globally-accessible knowledge base of adversary tactics and techniques.", ["framework", "reference"], { lang: "Reference" }),

  /* ───── Password & crypto ───── */
  t("Hashcat", "https://hashcat.net/hashcat/", "Password & Crypto", "World's fastest GPU-accelerated password recovery utility.", ["cracking", "gpu"], { lang: "C", featured: true }),
  t("John the Ripper", "https://www.openwall.com/john/", "Password & Crypto", "Classic fast password cracker supporting hundreds of hash types.", ["cracking"], { lang: "C" }),
  t("Hydra", "https://github.com/vanhauser-thc/thc-hydra", "Password & Crypto", "Parallelised network login cracker supporting dozens of protocols.", ["bruteforce"], { lang: "C" }),
  t("SecLists", "https://github.com/danielmiessler/SecLists", "Password & Crypto", "The security tester's companion: usernames, passwords, URLs, payloads and more.", ["wordlists"], { lang: "Lists" }),
  t("CyberChef", "https://gchq.github.io/CyberChef/", "Password & Crypto", "The 'Cyber Swiss Army Knife' by GCHQ for encoding, decoding and crypto in the browser.", ["encoding", "web"], { lang: "JavaScript", featured: true }),
  t("Bitwarden", "https://bitwarden.com", "Password & Crypto", "Open-source password manager. Use unique passwords everywhere.", ["manager"], { lang: "TypeScript" }),

  /* ───── RE & forensics ───── */
  t("Ghidra", "https://ghidra-sre.org", "Reverse Engineering & Forensics", "NSA's open-source software reverse engineering suite with a decompiler.", ["decompiler"], { lang: "Java", featured: true }),
  t("Radare2", "https://github.com/radareorg/radare2", "Reverse Engineering & Forensics", "UNIX-like reverse engineering framework and command-line toolset.", ["disassembler"], { lang: "C" }),
  t("Cutter", "https://cutter.re", "Reverse Engineering & Forensics", "Free and open-source GUI for radare2 with a Ghidra decompiler.", ["gui"], { lang: "C++" }),
  t("Volatility 3", "https://github.com/volatilityfoundation/volatility3", "Reverse Engineering & Forensics", "Memory forensics framework for extracting digital artifacts from RAM dumps.", ["memory", "dfir"], { lang: "Python" }),
  t("Autopsy", "https://www.autopsy.com", "Reverse Engineering & Forensics", "Digital forensics platform and graphical interface to The Sleuth Kit.", ["dfir", "disk"], { lang: "Java" }),
  t("YARA", "https://github.com/VirusTotal/yara", "Reverse Engineering & Forensics", "The pattern-matching Swiss knife for malware researchers.", ["malware", "rules"], { lang: "C" }),
  t("VirusTotal", "https://www.virustotal.com", "Reverse Engineering & Forensics", "Analyze suspicious files and URLs with 70+ antivirus engines. API available.", ["malware", "api"], { free: false }),

  /* ───── SAST / SCA / secrets (Wiz list) ───── */
  t("Semgrep", "https://github.com/semgrep/semgrep", "SAST / SCA / Secrets", "Fast static analysis with easy-to-write custom rules across 30+ languages.", ["sast", "multi-lang"], { lang: "OCaml", featured: true }),
  t("SonarQube", "https://github.com/SonarSource/sonarqube", "SAST / SCA / Secrets", "Continuous code quality and security inspection with quality gates (Community Edition).", ["sast", "quality"], { lang: "Java" }),
  t("Bandit", "https://github.com/PyCQA/bandit", "SAST / SCA / Secrets", "Finds common security issues in Python code. A must-have in every Python CI pipeline.", ["python", "sast"], { lang: "Python", featured: true }),
  t("pip-audit", "https://github.com/pypa/pip-audit", "SAST / SCA / Secrets", "Audit Python environments and requirements files for known vulnerabilities.", ["python", "sca"], { lang: "Python" }),
  t("Safety CLI", "https://github.com/pyupio/safety", "SAST / SCA / Secrets", "Scan Python dependencies against a curated vulnerability database.", ["python", "sca"], { lang: "Python" }),
  t("Gitleaks", "https://github.com/gitleaks/gitleaks", "SAST / SCA / Secrets", "Detect hard-coded secrets like passwords and API keys in git repos.", ["secrets"], { lang: "Go", featured: true }),
  t("TruffleHog", "https://github.com/trufflesecurity/trufflehog", "SAST / SCA / Secrets", "Find, verify and analyze leaked credentials across git, S3, Docker and more.", ["secrets"], { lang: "Go" }),
  t("Bearer", "https://github.com/Bearer/bearer", "SAST / SCA / Secrets", "SAST tool aligned with OWASP Top 10 that also prioritises sensitive data flows.", ["sast", "privacy"], { lang: "Go" }),
  t("Graudit", "https://github.com/wireghoul/graudit", "SAST / SCA / Secrets", "Lightweight grep-based source code auditing with signature databases.", ["sast", "grep"], { lang: "Shell" }),
  t("Horusec", "https://github.com/ZupIT/horusec", "SAST / SCA / Secrets", "Multi-language SAST orchestrator with a web UI for managing vulnerabilities.", ["sast"], { lang: "Go" }),
  t("OWASP Dependency-Check", "https://github.com/jeremylong/DependencyCheck", "SAST / SCA / Secrets", "Software composition analysis for finding known-vulnerable dependencies.", ["sca"], { lang: "Java" }),
  t("Brakeman", "https://github.com/presidentbeef/brakeman", "SAST / SCA / Secrets", "Static analysis security scanner for Ruby on Rails applications.", ["ruby"], { lang: "Ruby" }),
  t("gosec", "https://github.com/securego/gosec", "SAST / SCA / Secrets", "Inspects Go source code for security problems by scanning the AST.", ["go"], { lang: "Go" }),
  t("ESLint security plugin", "https://github.com/eslint-community/eslint-plugin-security", "SAST / SCA / Secrets", "ESLint rules that flag potential security hotspots in JavaScript and Node.js.", ["javascript"], { lang: "JavaScript" }),

  /* ───── Cloud / container / IaC ───── */
  t("Trivy", "https://github.com/aquasecurity/trivy", "Cloud, Container & IaC", "All-in-one scanner for containers, filesystems, IaC and secrets.", ["containers", "iac"], { lang: "Go", featured: true }),
  t("Checkov", "https://github.com/bridgecrewio/checkov", "Cloud, Container & IaC", "Static analysis for Terraform, CloudFormation, Kubernetes and Dockerfiles. Pip-installable.", ["iac", "terraform"], { lang: "Python" }),
  t("Prowler", "https://github.com/prowler-cloud/prowler", "Cloud, Container & IaC", "Open-source cloud security assessment for AWS, Azure, GCP and Kubernetes.", ["cloud", "audit"], { lang: "Python" }),
  t("ScoutSuite", "https://github.com/nccgroup/ScoutSuite", "Cloud, Container & IaC", "Multi-cloud security auditing tool for assessing posture.", ["cloud"], { lang: "Python" }),
  t("kube-bench", "https://github.com/aquasecurity/kube-bench", "Cloud, Container & IaC", "Checks whether Kubernetes is deployed according to the CIS benchmark.", ["kubernetes"], { lang: "Go" }),
  t("Falco", "https://github.com/falcosecurity/falco", "Cloud, Container & IaC", "Cloud-native runtime security detecting abnormal behaviour in containers.", ["runtime"], { lang: "C++" }),
  t("Grype", "https://github.com/anchore/grype", "Cloud, Container & IaC", "Vulnerability scanner for container images and filesystems.", ["sca", "containers"], { lang: "Go" }),
];
