import type { PyScript } from "./types";

export const moreScripts: PyScript[] = [
  /* ───────────── SECURITY ───────────── */
  {
    id: "password-generator",
    title: "Secure Password & Passphrase Generator",
    category: "security",
    difficulty: "Beginner",
    description:
      "Generates cryptographically secure passwords using the secrets module, with entropy estimate. Never use random for passwords.",
    tags: ["secrets", "entropy", "passwords"],
    deps: [],
    usage: "python passgen.py --length 20 --count 5",
    code: String.raw`#!/usr/bin/env python3
"""Cryptographically secure password generator."""
import argparse
import math
import secrets
import string

def generate(length: int, symbols: bool) -> str:
    alphabet = string.ascii_letters + string.digits + (string.punctuation if symbols else "")
    while True:
        pw = "".join(secrets.choice(alphabet) for _ in range(length))
        # make sure every character class is represented
        if (any(c.islower() for c in pw) and any(c.isupper() for c in pw)
                and any(c.isdigit() for c in pw)
                and (not symbols or any(c in string.punctuation for c in pw))):
            return pw

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("--length", type=int, default=16)
    ap.add_argument("--count", type=int, default=1)
    ap.add_argument("--no-symbols", action="store_true")
    a = ap.parse_args()

    pool = 62 + (0 if a.no_symbols else len(string.punctuation))
    bits = a.length * math.log2(pool)
    for _ in range(a.count):
        print(generate(a.length, not a.no_symbols))
    print(f"\n~{bits:.0f} bits of entropy")
`,
  },
  {
    id: "hibp-check",
    title: "Have I Been Pwned Password Check",
    category: "security",
    difficulty: "Intermediate",
    description:
      "Checks if a password appeared in known data breaches using the k-anonymity API: only the first 5 hash characters ever leave your machine.",
    tags: ["breach", "k-anonymity", "api"],
    deps: ["requests"],
    usage: "python pwned.py   # prompts securely for the password",
    code: String.raw`#!/usr/bin/env python3
"""Check a password against HIBP without ever sending it."""
import getpass
import hashlib

import requests

def pwned_count(password: str) -> int:
    sha1 = hashlib.sha1(password.encode()).hexdigest().upper()
    prefix, suffix = sha1[:5], sha1[5:]
    r = requests.get(f"https://api.pwnedpasswords.com/range/{prefix}",
                     headers={"Add-Padding": "true"}, timeout=10)
    r.raise_for_status()
    for line in r.text.splitlines():
        h, count = line.split(":")
        if h == suffix:
            return int(count)
    return 0

if __name__ == "__main__":
    pw = getpass.getpass("Password to check: ")
    n = pwned_count(pw)
    print(f"FOUND in {n:,} breaches - change it now!" if n else "Not found in known breaches.")
`,
  },
  {
    id: "integrity-monitor",
    title: "File Integrity Monitor",
    category: "security",
    difficulty: "Intermediate",
    description:
      "Creates a SHA-256 baseline of a directory and later reports any added, removed or modified file. A tiny take on Tripwire / AIDE.",
    tags: ["hashing", "blue team", "monitoring"],
    deps: [],
    usage: "python fim.py init /etc/nginx && python fim.py check /etc/nginx",
    code: String.raw`#!/usr/bin/env python3
"""Baseline + verify directory integrity with SHA-256."""
import hashlib
import json
import sys
from pathlib import Path

DB = Path("baseline.json")

def digest(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()

def snapshot(root: Path) -> dict[str, str]:
    return {str(p): digest(p) for p in sorted(root.rglob("*")) if p.is_file()}

def main(mode: str, root: Path) -> None:
    current = snapshot(root)
    if mode == "init":
        DB.write_text(json.dumps(current, indent=2))
        print(f"Baseline stored for {len(current)} files.")
        return
    base = json.loads(DB.read_text())
    added = current.keys() - base.keys()
    removed = base.keys() - current.keys()
    changed = [f for f in current.keys() & base.keys() if current[f] != base[f]]
    for label, items in (("ADDED", added), ("REMOVED", removed), ("MODIFIED", changed)):
        for f in sorted(items):
            print(f"[{label}] {f}")
    if not (added or removed or changed):
        print("All files match the baseline.")

if __name__ == "__main__":
    if len(sys.argv) != 3 or sys.argv[1] not in ("init", "check"):
        sys.exit("usage: fim.py init|check DIRECTORY")
    main(sys.argv[1], Path(sys.argv[2]))
`,
  },
  {
    id: "port-scanner",
    title: "Threaded TCP Port Scanner",
    category: "security",
    difficulty: "Intermediate",
    description:
      "Fast multi-threaded TCP connect scanner with service names. Learn how Nmap works under the hood. Only scan systems you own or have written permission to test.",
    tags: ["recon", "sockets", "networking"],
    deps: [],
    ethical: true,
    usage: "python portscan.py 127.0.0.1 --ports 1-1024",
    code: String.raw`#!/usr/bin/env python3
"""Educational TCP connect scanner. AUTHORISED TARGETS ONLY."""
import argparse
import socket
from concurrent.futures import ThreadPoolExecutor

def check(host: str, port: int, timeout: float):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(timeout)
        if s.connect_ex((host, port)) == 0:
            try:
                service = socket.getservbyport(port)
            except OSError:
                service = "unknown"
            return port, service
    return None

def parse_ports(spec: str) -> range:
    lo, _, hi = spec.partition("-")
    return range(int(lo), int(hi or lo) + 1)

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("host")
    ap.add_argument("--ports", default="1-1024")
    ap.add_argument("--timeout", type=float, default=0.5)
    ap.add_argument("--threads", type=int, default=200)
    a = ap.parse_args()

    ip = socket.gethostbyname(a.host)
    print(f"Scanning {a.host} ({ip}) ...")
    with ThreadPoolExecutor(a.threads) as pool:
        results = pool.map(lambda p: check(ip, p, a.timeout), parse_ports(a.ports))
    open_ports = [r for r in results if r]
    for port, service in open_ports:
        print(f"{port:>5}/tcp  open  {service}")
    print(f"\n{len(open_ports)} open port(s).")
`,
  },
  {
    id: "header-audit",
    title: "HTTP Security Headers Auditor",
    category: "security",
    difficulty: "Beginner",
    description:
      "Grades a website's HTTP security headers (HSTS, CSP, X-Frame-Options...) and tells you what to add. A quick win for any web developer.",
    tags: ["appsec", "headers", "owasp"],
    deps: ["requests"],
    usage: "python headers.py https://example.com",
    code: String.raw`#!/usr/bin/env python3
"""Audit HTTP security response headers."""
import sys

import requests

CHECKS = {
    "Strict-Transport-Security": "Forces HTTPS (add max-age=31536000; includeSubDomains)",
    "Content-Security-Policy": "Mitigates XSS and data injection",
    "X-Content-Type-Options": "Use 'nosniff' to stop MIME sniffing",
    "X-Frame-Options": "Use DENY or SAMEORIGIN against clickjacking",
    "Referrer-Policy": "Limit referrer leakage, e.g. strict-origin-when-cross-origin",
    "Permissions-Policy": "Restrict powerful browser features (camera, geolocation)",
    "Cross-Origin-Opener-Policy": "Isolate browsing context (same-origin)",
}

def audit(url: str) -> None:
    r = requests.get(url, timeout=10, allow_redirects=True)
    print(f"{r.url}  [{r.status_code}]\n")
    score = 0
    for header, advice in CHECKS.items():
        value = r.headers.get(header)
        if value:
            score += 1
            print(f"  PASS  {header}: {value[:70]}")
        else:
            print(f"  MISS  {header}  -> {advice}")
    for leak in ("Server", "X-Powered-By"):
        if leak in r.headers:
            print(f"  INFO  {leak} reveals: {r.headers[leak]}")
    print(f"\nScore: {score}/{len(CHECKS)}")

if __name__ == "__main__":
    audit(sys.argv[1] if len(sys.argv) > 1 else "https://example.com")
`,
  },
  {
    id: "ssl-expiry",
    title: "SSL Certificate Expiry Watcher",
    category: "security",
    difficulty: "Beginner",
    description:
      "Checks the TLS certificate of any list of domains and warns when it will expire soon. Never get surprised by an outage again.",
    tags: ["tls", "ssl", "monitoring"],
    deps: [],
    usage: "python certs.py example.com github.com python.org",
    code: String.raw`#!/usr/bin/env python3
"""Warn about expiring TLS certificates."""
import socket
import ssl
import sys
from datetime import datetime, timezone

def days_left(host: str, port: int = 443) -> int:
    ctx = ssl.create_default_context()
    with socket.create_connection((host, port), timeout=8) as sock:
        with ctx.wrap_socket(sock, server_hostname=host) as tls:
            cert = tls.getpeercert()
    expires = datetime.strptime(cert["notAfter"], "%b %d %H:%M:%S %Y %Z")
    return (expires.replace(tzinfo=timezone.utc) - datetime.now(timezone.utc)).days

if __name__ == "__main__":
    for host in sys.argv[1:] or ["example.com"]:
        try:
            d = days_left(host)
            state = "EXPIRED" if d < 0 else "RENEW SOON" if d < 21 else "ok"
            print(f"{host:30} {d:5d} days  {state}")
        except Exception as exc:
            print(f"{host:30} ERROR {exc}")
`,
  },
  {
    id: "secret-scanner",
    title: "Hard-coded Secrets Scanner",
    category: "security",
    difficulty: "Intermediate",
    description:
      "Greps a repository for leaked API keys, private keys and tokens using well-known patterns. A mini version of Gitleaks / TruffleHog.",
    tags: ["devsecops", "regex", "git"],
    deps: [],
    usage: "python secrets_scan.py ./my-project",
    code: String.raw`#!/usr/bin/env python3
"""Scan source files for credentials that should not be committed."""
import re
import sys
from pathlib import Path

PATTERNS = {
    "AWS Access Key": r"AKIA[0-9A-Z]{16}",
    "GitHub Token": r"gh[pousr]_[A-Za-z0-9]{36,}",
    "Slack Token": r"xox[baprs]-[A-Za-z0-9-]{10,}",
    "Google API Key": r"AIza[0-9A-Za-z_-]{35}",
    "Private Key": r"-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----",
    "Generic secret": r"(?i)(?:password|secret|api[_-]?key|token)\s*[:=]\s*['\"][^'\"\s]{8,}['\"]",
}
SKIP_DIRS = {".git", "node_modules", ".venv", "venv", "__pycache__", "dist"}

def scan(root: Path) -> int:
    hits = 0
    for p in root.rglob("*"):
        if not p.is_file() or set(p.parts) & SKIP_DIRS or p.stat().st_size > 1_000_000:
            continue
        try:
            text = p.read_text(encoding="utf-8")
        except (UnicodeDecodeError, OSError):
            continue
        for lineno, line in enumerate(text.splitlines(), 1):
            for name, rx in PATTERNS.items():
                if re.search(rx, line):
                    hits += 1
                    print(f"{p}:{lineno}  [{name}]  {line.strip()[:60]}...")
    return hits

if __name__ == "__main__":
    found = scan(Path(sys.argv[1] if len(sys.argv) > 1 else "."))
    print(f"\n{found} potential secret(s) found.")
    sys.exit(1 if found else 0)   # non-zero exit = fail the CI job
`,
  },
  {
    id: "ssh-log-analyzer",
    title: "SSH Brute-Force Log Analyzer",
    category: "security",
    difficulty: "Intermediate",
    description:
      "Parses auth.log and ranks the IP addresses with the most failed SSH logins. Feed the output into fail2ban or firewall rules.",
    tags: ["blue team", "logs", "ssh"],
    deps: [],
    usage: "sudo python sshfail.py /var/log/auth.log --min 5",
    code: String.raw`#!/usr/bin/env python3
"""Rank source IPs by failed SSH authentication attempts."""
import argparse
import re
from collections import Counter

FAILED = re.compile(r"Failed password for (?:invalid user )?(\S+) from (\d+\.\d+\.\d+\.\d+)")

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("logfile", nargs="?", default="/var/log/auth.log")
    ap.add_argument("--min", type=int, default=3)
    a = ap.parse_args()

    ips, users = Counter(), Counter()
    with open(a.logfile, errors="ignore") as f:
        for line in f:
            if m := FAILED.search(line):
                users[m.group(1)] += 1
                ips[m.group(2)] += 1

    print("Top offending IPs")
    for ip, n in ips.most_common(15):
        if n >= a.min:
            print(f"  {ip:16} {n:5} attempts")
    print("\nMost targeted usernames:", ", ".join(f"{u}({n})" for u, n in users.most_common(5)))

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "file-hasher",
    title: "Universal File Hasher & Verifier",
    category: "security",
    difficulty: "Beginner",
    description:
      "Compute MD5, SHA-1, SHA-256 and SHA-512 of any file at once and verify it against a checksum you downloaded.",
    tags: ["checksum", "hashlib", "verify"],
    deps: [],
    usage: "python hashes.py ubuntu.iso --verify <sha256>",
    code: String.raw`#!/usr/bin/env python3
"""Hash a file with several algorithms and optionally verify a checksum."""
import argparse
import hashlib
from pathlib import Path

ALGOS = ("md5", "sha1", "sha256", "sha512")

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("file", type=Path)
    ap.add_argument("--verify", help="expected checksum (any algorithm)")
    a = ap.parse_args()

    hashers = {name: hashlib.new(name) for name in ALGOS}
    with a.file.open("rb") as f:
        while chunk := f.read(1 << 20):
            for h in hashers.values():
                h.update(chunk)
    digests = {n: h.hexdigest() for n, h in hashers.items()}
    for name, d in digests.items():
        print(f"{name:7} {d}")
    if a.verify:
        ok = a.verify.lower() in digests.values()
        print("\nChecksum", "MATCHES" if ok else "DOES NOT MATCH - do not trust this file!")

if __name__ == "__main__":
    main()
`,
  },

  /* ───────────── WEB ───────────── */
  {
    id: "uptime-monitor",
    title: "Website Uptime Monitor",
    category: "web",
    difficulty: "Beginner",
    description:
      "Pings a list of URLs every minute, measures response time and sends a desktop or console alert the moment something goes down.",
    tags: ["monitoring", "requests", "alerts"],
    deps: ["requests"],
    usage: "python uptime.py https://mysite.com https://api.mysite.com",
    code: String.raw`#!/usr/bin/env python3
"""Simple uptime monitor with state-change alerts."""
import sys
import time
from datetime import datetime

import requests

def check(url: str):
    try:
        r = requests.get(url, timeout=10)
        return r.ok, r.elapsed.total_seconds() * 1000, r.status_code
    except requests.RequestException as exc:
        return False, 0, type(exc).__name__

def main(urls: list[str], interval: int = 60) -> None:
    state = {u: True for u in urls}
    while True:
        for url in urls:
            ok, ms, info = check(url)
            stamp = datetime.now().strftime("%H:%M:%S")
            print(f"{stamp} {'UP  ' if ok else 'DOWN'} {url} {ms:6.0f}ms {info}")
            if ok != state[url]:
                print(f"  >>> ALERT: {url} is now {'BACK UP' if ok else 'DOWN'}")
                # hook: send email / Slack webhook / push notification here
                state[url] = ok
        time.sleep(interval)

if __name__ == "__main__":
    main(sys.argv[1:] or ["https://example.com"])
`,
  },
  {
    id: "link-checker",
    title: "Broken Link Checker",
    category: "web",
    difficulty: "Intermediate",
    description:
      "Crawls a page, collects every link and checks them concurrently for 404s and timeouts. Keep your site's SEO healthy.",
    tags: ["seo", "scraping", "concurrency"],
    deps: ["requests", "beautifulsoup4"],
    usage: "python links.py https://example.com",
    code: String.raw`#!/usr/bin/env python3
"""Find broken links on a web page."""
import sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urljoin, urlparse

import requests
from bs4 import BeautifulSoup

def status(url: str):
    try:
        r = requests.head(url, allow_redirects=True, timeout=8)
        if r.status_code in (403, 405):          # some servers reject HEAD
            r = requests.get(url, stream=True, timeout=8)
        return url, r.status_code
    except requests.RequestException as exc:
        return url, type(exc).__name__

def main(page: str) -> None:
    html = requests.get(page, timeout=10).text
    soup = BeautifulSoup(html, "html.parser")
    links = {urljoin(page, a["href"]) for a in soup.find_all("a", href=True)}
    links = {l for l in links if urlparse(l).scheme in ("http", "https")}
    print(f"Checking {len(links)} links ...\n")
    with ThreadPoolExecutor(16) as pool:
        bad = [(u, s) for u, s in pool.map(status, links)
               if not (isinstance(s, int) and s < 400)]
    for url, s in sorted(bad):
        print(f"BROKEN [{s}] {url}")
    print(f"\n{len(bad)} broken / {len(links)} total")

if __name__ == "__main__":
    main(sys.argv[1])
`,
  },
  {
    id: "headline-scraper",
    title: "News Headline Scraper",
    category: "web",
    difficulty: "Beginner",
    description:
      "A beginner-friendly scraper template: fetch a page, parse the HTML and export the headlines to CSV. Always respect robots.txt and Terms of Service.",
    tags: ["scraping", "beautifulsoup", "csv"],
    deps: ["requests", "beautifulsoup4"],
    usage: "python headlines.py",
    code: String.raw`#!/usr/bin/env python3
"""Scrape top stories from Hacker News into a CSV."""
import csv

import requests
from bs4 import BeautifulSoup

URL = "https://news.ycombinator.com/"
HEADERS = {"User-Agent": "Mozilla/5.0 (educational scraper)"}

def scrape() -> list[dict]:
    soup = BeautifulSoup(requests.get(URL, headers=HEADERS, timeout=10).text, "html.parser")
    rows = []
    for item in soup.select("tr.athing"):
        link = item.select_one("span.titleline > a")
        score = item.find_next_sibling("tr").select_one("span.score")
        rows.append({
            "title": link.text,
            "url": link["href"],
            "points": int(score.text.split()[0]) if score else 0,
        })
    return rows

if __name__ == "__main__":
    data = scrape()
    with open("headlines.csv", "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=["title", "url", "points"])
        w.writeheader()
        w.writerows(data)
    for row in sorted(data, key=lambda r: -r["points"])[:5]:
        print(f"{row['points']:4}  {row['title']}")
    print(f"\nSaved {len(data)} rows to headlines.csv")
`,
  },
  {
    id: "weather-cli",
    title: "Terminal Weather & Forecast",
    category: "web",
    difficulty: "Beginner",
    description:
      "Gets current conditions and a 3-day forecast for any city using the free, key-less Open-Meteo API.",
    tags: ["api", "json", "no api key"],
    deps: ["requests"],
    usage: 'python weather.py "Kuala Lumpur"',
    code: String.raw`#!/usr/bin/env python3
"""Weather in your terminal via Open-Meteo (no API key)."""
import sys

import requests

CODES = {0: "Clear", 1: "Mostly clear", 2: "Partly cloudy", 3: "Overcast", 45: "Fog",
         51: "Drizzle", 61: "Rain", 63: "Rain", 65: "Heavy rain", 71: "Snow",
         80: "Showers", 95: "Thunderstorm"}

def main(city: str) -> None:
    geo = requests.get("https://geocoding-api.open-meteo.com/v1/search",
                       params={"name": city, "count": 1}, timeout=10).json()
    if not geo.get("results"):
        sys.exit(f"City not found: {city}")
    g = geo["results"][0]
    w = requests.get("https://api.open-meteo.com/v1/forecast", params={
        "latitude": g["latitude"], "longitude": g["longitude"],
        "current_weather": True, "timezone": "auto",
        "daily": "temperature_2m_max,temperature_2m_min,weathercode",
    }, timeout=10).json()

    cur = w["current_weather"]
    print(f"{g['name']}, {g.get('country', '')}")
    print(f"Now: {cur['temperature']}C, wind {cur['windspeed']} km/h, "
          f"{CODES.get(cur['weathercode'], 'n/a')}\n")
    d = w["daily"]
    for i in range(3):
        print(f"{d['time'][i]}  {d['temperature_2m_min'][i]:>5}..{d['temperature_2m_max'][i]:<5}C "
              f"{CODES.get(d['weathercode'][i], '')}")

if __name__ == "__main__":
    main(" ".join(sys.argv[1:]) or "London")
`,
  },
  {
    id: "currency",
    title: "Live Currency Converter",
    category: "web",
    difficulty: "Beginner",
    description:
      "Convert between 30+ currencies using the free Frankfurter API (European Central Bank rates). No signup required.",
    tags: ["finance", "api", "cli"],
    deps: ["requests"],
    usage: "python fx.py 250 USD MYR",
    code: String.raw`#!/usr/bin/env python3
"""Convert currencies with ECB rates (frankfurter.app)."""
import sys

import requests

def convert(amount: float, src: str, dst: str) -> tuple[float, str]:
    r = requests.get("https://api.frankfurter.app/latest",
                     params={"amount": amount, "from": src.upper(), "to": dst.upper()},
                     timeout=10)
    r.raise_for_status()
    data = r.json()
    return data["rates"][dst.upper()], data["date"]

if __name__ == "__main__":
    if len(sys.argv) != 4:
        sys.exit("usage: fx.py AMOUNT FROM TO   e.g. fx.py 100 EUR USD")
    amount, src, dst = float(sys.argv[1]), sys.argv[2], sys.argv[3]
    result, date = convert(amount, src, dst)
    print(f"{amount:,.2f} {src.upper()} = {result:,.2f} {dst.upper()}   (rates of {date})")
`,
  },

  /* ───────────── DATA ───────────── */
  {
    id: "csv-merge",
    title: "Merge Many CSV / Excel Files",
    category: "data",
    difficulty: "Beginner",
    description:
      "Combine dozens of monthly CSV or XLSX exports into one clean, de-duplicated file with a column showing the source file.",
    tags: ["pandas", "excel", "reports"],
    deps: ["pandas", "openpyxl"],
    usage: 'python merge.py "./reports/*.csv" merged.xlsx',
    code: String.raw`#!/usr/bin/env python3
"""Merge CSV/XLSX files into a single sheet."""
import sys
from glob import glob
from pathlib import Path

import pandas as pd

def load(path: str) -> pd.DataFrame:
    df = pd.read_excel(path) if path.lower().endswith((".xlsx", ".xls")) else pd.read_csv(path)
    df["source_file"] = Path(path).name
    return df

if __name__ == "__main__":
    pattern, out = sys.argv[1], sys.argv[2]
    files = sorted(glob(pattern))
    if not files:
        sys.exit("No files matched.")
    merged = pd.concat((load(f) for f in files), ignore_index=True)
    before = len(merged)
    merged = merged.drop_duplicates(subset=[c for c in merged.columns if c != "source_file"])
    if out.endswith(".xlsx"):
        merged.to_excel(out, index=False)
    else:
        merged.to_csv(out, index=False)
    print(f"{len(files)} files, {before} rows -> {len(merged)} rows saved to {out}")
`,
  },
  {
    id: "json-tools",
    title: "JSON Flatten & Convert to CSV",
    category: "data",
    difficulty: "Intermediate",
    description:
      "Flattens deeply nested API JSON into columns and writes a spreadsheet-ready CSV. Handy for analysing API responses.",
    tags: ["json", "csv", "api"],
    deps: [],
    usage: "python json2csv.py response.json out.csv",
    code: String.raw`#!/usr/bin/env python3
"""Flatten nested JSON and export to CSV."""
import csv
import json
import sys

def flatten(obj, prefix: str = "") -> dict:
    out = {}
    if isinstance(obj, dict):
        for k, v in obj.items():
            out.update(flatten(v, f"{prefix}{k}."))
    elif isinstance(obj, list):
        for i, v in enumerate(obj):
            out.update(flatten(v, f"{prefix}{i}."))
    else:
        out[prefix.rstrip(".")] = obj
    return out

if __name__ == "__main__":
    src, dst = sys.argv[1], sys.argv[2]
    data = json.load(open(src, encoding="utf-8"))
    records = data if isinstance(data, list) else [data]
    rows = [flatten(r) for r in records]
    cols = sorted({c for r in rows for c in r})
    with open(dst, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, fieldnames=cols)
        w.writeheader()
        w.writerows(rows)
    print(f"{len(rows)} rows x {len(cols)} columns -> {dst}")
`,
  },
  {
    id: "word-frequency",
    title: "Text Analyzer & Word Frequency",
    category: "data",
    difficulty: "Beginner",
    description:
      "Counts words, sentences, reading time and the most frequent meaningful words in any text file. Great for writers and students.",
    tags: ["nlp", "text", "counter"],
    deps: [],
    usage: "python textstats.py essay.txt",
    code: String.raw`#!/usr/bin/env python3
"""Quick statistics for a text file."""
import re
import sys
from collections import Counter

STOP = set("the a an and or but of to in on at for with is are was were be been it this that "
           "as by from not have has had i you he she they we his her their our your my".split())

if __name__ == "__main__":
    text = open(sys.argv[1], encoding="utf-8").read()
    words = re.findall(r"[A-Za-z']+", text.lower())
    sentences = [s for s in re.split(r"[.!?]+", text) if s.strip()]
    print(f"Words:      {len(words):,}")
    print(f"Sentences:  {len(sentences):,}")
    print(f"Avg words/sentence: {len(words) / max(len(sentences), 1):.1f}")
    print(f"Reading time: ~{len(words) / 230:.1f} min")
    print("\nTop words:")
    for w, n in Counter(x for x in words if x not in STOP and len(x) > 2).most_common(10):
        print(f"  {w:15} {'#' * min(n, 40)} {n}")
`,
  },

  /* ───────────── MEDIA ───────────── */
  {
    id: "image-resizer",
    title: "Batch Image Resizer & WebP Converter",
    category: "media",
    difficulty: "Beginner",
    description:
      "Resize every image in a folder to a max width and convert to WebP, cutting file sizes by up to 80% for faster websites.",
    tags: ["pillow", "webp", "optimisation"],
    deps: ["Pillow"],
    usage: "python resize.py ./photos --width 1600 --quality 82",
    code: String.raw`#!/usr/bin/env python3
"""Batch-resize and convert images to WebP."""
import argparse
from pathlib import Path

from PIL import Image, ImageOps

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("folder", type=Path)
    ap.add_argument("--width", type=int, default=1600)
    ap.add_argument("--quality", type=int, default=82)
    a = ap.parse_args()

    out = a.folder / "optimized"
    out.mkdir(exist_ok=True)
    saved = 0
    for p in a.folder.iterdir():
        if p.suffix.lower() not in {".jpg", ".jpeg", ".png", ".bmp", ".tiff"}:
            continue
        with Image.open(p) as im:
            im = ImageOps.exif_transpose(im)          # respect phone rotation
            if im.width > a.width:
                im = im.resize((a.width, int(im.height * a.width / im.width)), Image.LANCZOS)
            dest = out / (p.stem + ".webp")
            im.save(dest, "WEBP", quality=a.quality)
        saved += p.stat().st_size - dest.stat().st_size
        print(f"{p.name} -> {dest.name}")
    print(f"\nSaved {saved / 1e6:.1f} MB")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "pdf-toolkit",
    title: "PDF Merge, Split & Extract",
    category: "media",
    difficulty: "Beginner",
    description:
      "Merge multiple PDFs, extract a page range, or dump all text, without uploading private documents to some random website.",
    tags: ["pdf", "pypdf", "privacy"],
    deps: ["pypdf"],
    usage: "python pdftool.py merge out.pdf a.pdf b.pdf",
    code: String.raw`#!/usr/bin/env python3
"""Offline PDF toolkit: merge | split | text."""
import sys

from pypdf import PdfReader, PdfWriter

def merge(out: str, files: list[str]) -> None:
    w = PdfWriter()
    for f in files:
        for page in PdfReader(f).pages:
            w.add_page(page)
    w.write(out)
    print(f"Merged {len(files)} files -> {out}")

def split(src: str, start: int, end: int, out: str) -> None:
    r, w = PdfReader(src), PdfWriter()
    for i in range(start - 1, min(end, len(r.pages))):
        w.add_page(r.pages[i])
    w.write(out)
    print(f"Pages {start}-{end} -> {out}")

def text(src: str) -> None:
    for i, page in enumerate(PdfReader(src).pages, 1):
        print(f"--- page {i} ---\n{page.extract_text()}")

if __name__ == "__main__":
    cmd, *args = sys.argv[1:]
    if cmd == "merge":
        merge(args[0], args[1:])
    elif cmd == "split":
        split(args[0], int(args[1]), int(args[2]), args[3])
    elif cmd == "text":
        text(args[0])
    else:
        sys.exit("usage: pdftool.py merge OUT A B ... | split SRC FROM TO OUT | text SRC")
`,
  },
  {
    id: "qr-code",
    title: "QR Code Generator",
    category: "media",
    difficulty: "Beginner",
    description:
      "Turn any URL, Wi-Fi credentials or text into a clean, high-error-correction QR code PNG in one line.",
    tags: ["qrcode", "wifi", "share"],
    deps: ["qrcode[pil]"],
    usage: 'python qr.py "https://example.com" site.png',
    code: String.raw`#!/usr/bin/env python3
"""Generate a QR code image. Supports Wi-Fi sharing."""
import sys

import qrcode
from qrcode.constants import ERROR_CORRECT_H

def make(data: str, out: str) -> None:
    qr = qrcode.QRCode(error_correction=ERROR_CORRECT_H, box_size=12, border=3)
    qr.add_data(data)
    qr.make(fit=True)
    qr.make_image(fill_color="#111827", back_color="white").save(out)
    print("Saved", out)

def wifi(ssid: str, password: str, security: str = "WPA") -> str:
    return f"WIFI:T:{security};S:{ssid};P:{password};;"

if __name__ == "__main__":
    if sys.argv[1] == "wifi":                      # qr.py wifi MyNet pass123 wifi.png
        make(wifi(sys.argv[2], sys.argv[3]), sys.argv[4])
    else:
        make(sys.argv[1], sys.argv[2] if len(sys.argv) > 2 else "qr.png")
`,
  },
  {
    id: "yt-dlp-wrapper",
    title: "Media Downloader (yt-dlp)",
    category: "media",
    difficulty: "Intermediate",
    description:
      "Download videos or extract audio as MP3 from thousands of sites with yt-dlp's Python API. Only download content you have rights to.",
    tags: ["yt-dlp", "audio", "video"],
    deps: ["yt-dlp"],
    usage: "python grab.py URL --audio",
    code: String.raw`#!/usr/bin/env python3
"""Download video or audio using yt-dlp (requires ffmpeg for MP3)."""
import argparse

from yt_dlp import YoutubeDL

def download(url: str, audio_only: bool, out_dir: str) -> None:
    opts = {
        "outtmpl": f"{out_dir}/%(title).80s.%(ext)s",
        "noplaylist": True,
        "quiet": True,
        "progress_hooks": [lambda d: d["status"] == "finished" and print("Downloaded:", d["filename"])],
    }
    if audio_only:
        opts.update({
            "format": "bestaudio/best",
            "postprocessors": [{"key": "FFmpegExtractAudio",
                                "preferredcodec": "mp3", "preferredquality": "192"}],
        })
    else:
        opts["format"] = "bv*[height<=1080]+ba/b[height<=1080]"
    with YoutubeDL(opts) as ydl:
        ydl.download([url])

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("url")
    ap.add_argument("--audio", action="store_true")
    ap.add_argument("--out", default="downloads")
    a = ap.parse_args()
    download(a.url, a.audio, a.out)
`,
  },

  /* ───────────── PRODUCTIVITY ───────────── */
  {
    id: "pomodoro",
    title: "Pomodoro Focus Timer",
    category: "productivity",
    difficulty: "Beginner",
    description:
      "A terminal Pomodoro timer with live countdown, long breaks and terminal bell alerts. Zero dependencies.",
    tags: ["focus", "timer", "terminal"],
    deps: [],
    usage: "python pomodoro.py --work 25 --short 5 --long 15",
    code: String.raw`#!/usr/bin/env python3
"""Pomodoro timer: work / short break / long break."""
import argparse
import time

def countdown(minutes: int, label: str) -> None:
    total = minutes * 60
    for left in range(total, -1, -1):
        m, s = divmod(left, 60)
        bar = "#" * int(30 * (total - left) / total)
        print(f"\r{label:12} {m:02d}:{s:02d} [{bar:<30}]", end="", flush=True)
        time.sleep(1)
    print("\a\n" + label + " finished!")

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--work", type=int, default=25)
    ap.add_argument("--short", type=int, default=5)
    ap.add_argument("--long", type=int, default=15)
    ap.add_argument("--rounds", type=int, default=4)
    a = ap.parse_args()
    for i in range(1, a.rounds + 1):
        countdown(a.work, f"Focus {i}/{a.rounds}")
        countdown(a.long if i == a.rounds else a.short, "Break")
    print("Session complete. Great work!")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\nStopped.")
`,
  },
  {
    id: "expense-tracker",
    title: "SQLite Expense Tracker",
    category: "productivity",
    difficulty: "Intermediate",
    description:
      "Log expenses from the command line, store them in SQLite and get a monthly breakdown by category. Your data stays local.",
    tags: ["sqlite", "finance", "cli"],
    deps: [],
    usage: 'python spend.py add 12.50 food "lunch"  |  python spend.py report',
    code: String.raw`#!/usr/bin/env python3
"""Tiny personal expense tracker backed by SQLite."""
import sqlite3
import sys
from datetime import date
from pathlib import Path

DB = Path.home() / ".expenses.db"

def conn() -> sqlite3.Connection:
    c = sqlite3.connect(DB)
    c.execute("""CREATE TABLE IF NOT EXISTS expenses(
        id INTEGER PRIMARY KEY, day TEXT, amount REAL, category TEXT, note TEXT)""")
    return c

def add(amount: float, category: str, note: str = "") -> None:
    with conn() as c:
        c.execute("INSERT INTO expenses(day, amount, category, note) VALUES (?,?,?,?)",
                  (date.today().isoformat(), amount, category.lower(), note))
    print(f"Added {amount:.2f} to {category}")

def report(month: str | None = None) -> None:
    month = month or date.today().strftime("%Y-%m")
    with conn() as c:
        rows = c.execute("""SELECT category, SUM(amount) FROM expenses
                            WHERE day LIKE ? GROUP BY category ORDER BY 2 DESC""",
                         (month + "%",)).fetchall()
    total = sum(r[1] for r in rows) or 1
    print(f"Spending for {month}")
    for cat, amt in rows:
        print(f"  {cat:14} {amt:9.2f}  {'#' * int(30 * amt / total)}")
    print(f"  {'TOTAL':14} {total:9.2f}")

if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "report"
    if cmd == "add":
        add(float(sys.argv[2]), sys.argv[3], " ".join(sys.argv[4:]))
    else:
        report()
`,
  },
  {
    id: "todo-cli",
    title: "JSON To-Do List CLI",
    category: "productivity",
    difficulty: "Beginner",
    description:
      "A friendly command-line to-do manager with priorities and due dates. Perfect first project to learn argparse and JSON persistence.",
    tags: ["argparse", "json", "beginner project"],
    deps: [],
    usage: 'python todo.py add "Write report" --due 2026-03-01 && python todo.py list',
    code: String.raw`#!/usr/bin/env python3
"""Command-line to-do list stored in ~/.todo.json."""
import argparse
import json
from pathlib import Path

FILE = Path.home() / ".todo.json"

def load() -> list[dict]:
    return json.loads(FILE.read_text()) if FILE.exists() else []

def save(items: list[dict]) -> None:
    FILE.write_text(json.dumps(items, indent=2))

def main() -> None:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    add = sub.add_parser("add")
    add.add_argument("text")
    add.add_argument("--due", default="")
    add.add_argument("--high", action="store_true")
    sub.add_parser("list")
    done = sub.add_parser("done")
    done.add_argument("id", type=int)
    a = ap.parse_args()

    items = load()
    if a.cmd == "add":
        items.append({"text": a.text, "due": a.due, "high": a.high, "done": False})
        save(items)
        print("Added.")
    elif a.cmd == "done":
        items[a.id - 1]["done"] = True
        save(items)
    for i, t in enumerate(items, 1):
        if a.cmd == "list" or a.cmd == "done":
            mark = "x" if t["done"] else " "
            star = "!" if t["high"] else " "
            print(f"{i:2}. [{mark}]{star} {t['text']}  {('(due ' + t['due'] + ')') if t['due'] else ''}")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "clipboard-history",
    title: "Clipboard History Logger",
    category: "productivity",
    difficulty: "Intermediate",
    description:
      "Runs quietly in the background and keeps a searchable log of everything you copy. Never lose that snippet again. Skips duplicates.",
    tags: ["clipboard", "background", "pyperclip"],
    deps: ["pyperclip"],
    usage: "python clip.py &   # then: grep -i invoice ~/clipboard_history.txt",
    code: String.raw`#!/usr/bin/env python3
"""Save every unique clipboard entry with a timestamp."""
import time
from datetime import datetime
from pathlib import Path

import pyperclip

LOG = Path.home() / "clipboard_history.txt"

def main() -> None:
    last = pyperclip.paste()
    print("Watching clipboard... (Ctrl+C to stop)")
    while True:
        current = pyperclip.paste()
        if current and current != last:
            last = current
            with LOG.open("a", encoding="utf-8") as f:
                f.write(f"[{datetime.now():%Y-%m-%d %H:%M:%S}] {current}\n{'-' * 40}\n")
        time.sleep(0.6)

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
`,
  },
];
