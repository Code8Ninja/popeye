export interface ToolDetail {
  /** How to install it. */
  install: string;
  /** A real, runnable example. */
  usage: string;
  /** The traps that catch people out. */
  pitfalls: string[];
}

/**
 * In-house cheat-sheet content for every tool. Kept separate from the
 * catalogue so the catalogue stays readable.
 */
export const toolDetails: Record<string, ToolDetail> = {
  /* ───── Python libraries ───── */
  Requests: {
    install: "pip install requests",
    usage: `import requests

r = requests.get("https://httpbin.org/get", timeout=10)
r.raise_for_status()          # turn 4xx/5xx into an exception
print(r.json()["headers"]["User-Agent"])`,
    pitfalls: [
      "No default timeout — a hung request blocks your script forever. Always pass timeout=.",
      "verify=False silences TLS warnings and quietly removes MITM protection. Never ship it.",
      "Session() reuses the TCP connection and keeps cookies; a plain get() does not.",
    ],
  },
  HTTPX: {
    install: "pip install httpx",
    usage: `import asyncio, httpx

async def main():
    async with httpx.AsyncClient(timeout=10) as client:
        results = await asyncio.gather(*(
            client.get(url) for url in urls
        ))
        print([r.status_code for r in results])

asyncio.run(main())`,
    pitfalls: [
      "HTTP/2 only works over TLS with a server that supports it — plain http:// stays on HTTP/1.1.",
      "The sync and async APIs share names; mixing them raises at runtime, not import time.",
      "HTTP/2 multiplexing can look like you opened 100 connections when you opened one.",
    ],
  },
  Rich: {
    install: "pip install rich",
    usage: `from rich.console import Console
from rich.table import Table

console = Console()
table = Table(title="Findings")
table.add_column("Host"); table.add_column("Severity")
table.add_row("10.0.0.5", "High")
console.print(table)`,
    pitfalls: [
      "Rich interprets [square brackets] as markup — escape user input or use console.print(str, markup=False).",
      "Console() writes to stdout; use Console(stderr=True) so logs do not corrupt piped output.",
      "In a non-TTY (cron, CI) output drops to plain text — that is expected, not a bug.",
    ],
  },
  Typer: {
    install: "pip install typer",
    usage: `import typer

app = typer.Typer()

@app.command()
def scan(target: str, ports: str = "1-1024", verbose: bool = False):
    """Scan a host."""
    if verbose:
        typer.echo(f"Scanning {target} ports {ports}")

if __name__ == "__main__":
    app()`,
    pitfalls: [
      "Boolean flags need an explicit bool annotation to render as --no-verbose instead of --verbose/--no-verbose.",
      "Typer reads docstrings for --help, so a missing docstring gives a useless help page.",
      "Requires Python 3.9+; on 3.8 use Annotated[...] from typing_extensions.",
    ],
  },
  Textual: {
    install: "pip install textual",
    usage: `from textual.app import App
from textual.widgets import Static

class Demo(App):
    def compose(self):
        yield Static("Hello from a TUI")

Demo().run()`,
    pitfalls: [
      "Widgets must be yielded from compose() — returning a list instead raises at runtime.",
      "Key bindings are matched in order; a too-greedy binding shadows your others.",
      "Long-running apps need on_unmount cleanup or the terminal stays in raw mode.",
    ],
  },
  Pandas: {
    install: "pip install pandas",
    usage: `import pandas as pd

df = pd.read_csv("hosts.csv")
df = df[df["port"].between(1, 65535)]
df.groupby("service")["host"].nunique().sort_values(ascending=False)`,
    pitfalls: [
      "read_csv silently parses strings like 'NA', 'null' and '1' as NaN — use keep_default_na=False when it matters.",
      "Chained assignment (df[df.a>1].b = 0) is deprecated and silently does nothing on copies.",
      "A 2 GB CSV does not fit in memory; switch to chunksize= or Polars.",
    ],
  },
  Polars: {
    install: "pip install polars",
    usage: `import polars as pl

df = (
    pl.scan_csv("hosts.csv")
      .filter(pl.col("port").is_between(1, 65535))
      .group_by("service")
      .agg(pl.col("host").n_unique().alias("hosts"))
      .sort("hosts", descending=True)
      .collect()
)`,
    pitfalls: [
      "Lazy frames do nothing until .collect() — forgetting it silently returns an empty result set.",
      "Polars and Pandas have different APIs; df.iloc[0] has no direct equivalent.",
      "The scan_csv schema is inferred — pass schema_overrides for columns with mixed types.",
    ],
  },
  Playwright: {
    install: "pip install playwright && playwright install chromium",
    usage: `from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page()
    page.goto("https://example.com", wait_until="networkidle")
    print(page.title())
    browser.close()`,
    pitfalls: [
      "pip install alone is not enough — you must also run `playwright install` to fetch the browsers.",
      "Dynamic content needs wait_for_selector(); networkidle is not 'the page finished'.",
      "headless=True hides differences — debug with headless=False and slow_mo=200.",
    ],
  },
  BeautifulSoup: {
    install: "pip install beautifulsoup4 lxml",
    usage: `from bs4 import BeautifulSoup
import requests

html = requests.get(url, timeout=10).text
soup = BeautifulSoup(html, "lxml")
for row in soup.select("table tr"):
    cells = [c.get_text(strip=True) for c in row.select("td")]
    if cells:
        print(cells)`,
    pitfalls: [
      "html.parser and lxml disagree on malformed HTML — pick one and stay consistent.",
      "select_one returns None when nothing matches; .text on None raises AttributeError.",
      "BeautifulSoup does not fetch or execute JavaScript — pair it with Playwright for SPAs.",
    ],
  },
  Scrapy: {
    install: "pip install scrapy",
    usage: `scrapy startproject demo
cd demo && scrapy genspider quotes quotes.toscrape.com
scrapy crawl quotes -o quotes.json`,
    pitfalls: [
      "The asyncio reactor became the default in recent versions; old tutorials that set it manually now error.",
      "Ignoring robots.txt and hammering a small site gets you blocked or banned.",
      "Without a DOWNLOAD_DELAY you will hammer the target and look like an attack.",
    ],
  },
  Watchdog: {
    install: "pip install watchdog",
    usage: `from watchdog.observers import Observer
from watchdog.events import FileSystemEventHandler

class H(FileSystemEventHandler):
    def on_created(self, event):
        if not event.is_directory:
            print("new file:", event.src_path)

observer = Observer()
observer.schedule(H(), ".", recursive=True)
observer.start()`,
    pitfalls: [
      "Events are not guaranteed to arrive in order — debounce before reacting.",
      "Network shares and some Docker volumes do not emit inotify events at all.",
      "on_moved fires instead of on_created for renames — handle both.",
    ],
  },
  schedule: {
    install: "pip install schedule",
    usage: `import schedule, time

def job():
    print("tick")

schedule.every(10).seconds.do(job)
schedule.every().day.at("10:30").do(job)

while True:
    schedule.run_pending()
    time.sleep(1)`,
    pitfalls: [
      "Jobs must be registered before the run loop starts, or they never fire.",
      "Nothing survives a restart — there is no persistence and no missed-job handling.",
      "The loop blocks the thread; use it in a dedicated process, not the main app.",
    ],
  },
  Pillow: {
    install: "pip install pillow",
    usage: `from PIL import Image, ImageOps

img = Image.open("photo.jpg")
img = ImageOps.exif_transpose(img)      # honour the phone's rotation
img.thumbnail((1200, 1200))
img.save("thumb.webp", "WEBP", quality=82)`,
    pitfalls: [
      "EXIF orientation is not applied automatically — photos from phones come out rotated until you call ImageOps.exif_transpose.",
      "Decompression bombs: Pillow warns and refuses images over a huge pixel count.",
      "convert() can silently drop EXIF, including GPS data you may have needed.",
    ],
  },
  Pydantic: {
    install: "pip install pydantic",
    usage: `from pydantic import BaseModel, Field

class Target(BaseModel):
    host: str
    port: int = Field(ge=1, le=65535)
    authorised: bool

t = Target(host="10.0.0.1", port=443, authorised=True)`,
    pitfalls: [
      "Pydantic v2 renamed the APIs: validator is now field_validator and .dict() is now .model_dump().",
      "Extra keys are ignored by default — set model_config = ConfigDict(extra='forbid') to catch typos.",
      "Validating a model is not the same as validating the environment; keep secrets out of models.",
    ],
  },
  Scapy: {
    install: "pip install scapy",
    usage: `from scapy.all import sniff, IP, TCP, Raw

def show(pkt):
    if pkt.haslayer(Raw):
        print(pkt[IP].src, "->", pkt[TCP].dport, pkt[Raw].load[:80])

sniff(filter="tcp port 80", prn=show, count=20)`,
    pitfalls: [
      "Raw sockets need root — otherwise Scapy falls back to sending via libpcap and cannot craft arbitrary packets.",
      "Sending forged ARP/IP packets on a LAN affects every host on that segment.",
      "Always sniff on your own interface; promiscuous mode on a shared network is not harmless.",
    ],
  },
  Pwntools: {
    install: "pip install pwntools",
    usage: `from pwn import *

context.binary = elf("./vuln")
p = process("./vuln")
p.sendline(b"A" * 64)
p.interactive()`,
    pitfalls: [
      "Some helpers expect gdb and 32-bit support libraries that are not installed by default.",
      "Debugging needs a matching libc — use pwn.libs to download the right one.",
      "Exploitation only against binaries and systems you are explicitly authorised to test.",
    ],
  },
  Impacket: {
    install: "pip install impacket",
    usage: `python3 -m impacket.examples.secretsdump \\
  -target 10.0.0.5 -u 'DOMAIN\\\\user' -p 'password' \\
  -dc-ip 10.0.0.1`,
    pitfalls: [
      "Newer Windows disables SMB signing and restricts SMB over the network — expect failures that are policy, not a bug.",
      "Every example performs real authentication; a wrong guess can lock an account.",
      "Run only against systems you own or have written permission to test.",
    ],
  },
  Cryptography: {
    install: "pip install cryptography",
    usage: `from cryptography.fernet import Fernet

key = Fernet.generate_key()
token = Fernet(key).encrypt(b"secret payload")
plain = Fernet(key).decrypt(token)`,
    pitfalls: [
      "Never design your own cipher — use a vetted library and standard modes.",
      "Fernet keys must be stored and rotated properly; a lost key means lost data.",
      "AES-GCM needs a fresh nonce per encryption and a unique value per key.",
    ],
  },

  /* ───── Dev productivity ───── */
  uv: {
    install: "curl -LsSf https://astral.sh/uv/install.sh | sh",
    usage: `uv init my-project
cd my-project
uv add requests
uv run pytest
uv pip compile requirements.in -o requirements.txt`,
    pitfalls: [
      "Do not mix uv and pip in the same virtualenv — you will get confusing resolution results.",
      "Commit uv.lock; it is what makes installs reproducible.",
      "uv pip compile produces hashes — add --generate-hashes for a signed pipeline.",
    ],
  },
  Ruff: {
    install: "pip install ruff   # or: uvx ruff",
    usage: `ruff check . --fix
ruff format .
ruff check --select S,B,ASYNC --statistics .`,
    pitfalls: [
      "The formatter can conflict with Black — pick one, or the two will fight over the same files.",
      "Ruff's rule names differ from flake8 plugins; check the mapping before porting a config.",
      "Lint generated code and vendored directories — otherwise you drown in noise.",
    ],
  },
  pytest: {
    install: "pip install pytest",
    usage: `def test_parse_port():
    assert parse_port("443") == 443

@pytest.mark.parametrize("bad", ["", "70000", "abc"])
def test_rejects(bad):
    with pytest.raises(ValueError):
        parse_port(bad)`,
    pitfalls: [
      "Never assert inside a try/except — a swallowed AssertionError makes the test pass when it should fail.",
      "Fixtures are cached per scope; a function-scoped fixture is re-created for every test.",
      "Tests that depend on execution order will pass locally and fail in CI.",
    ],
  },
  "pre-commit": {
    install: "pip install pre-commit",
    usage: `pre-commit install
pre-commit run --all-files
pre-commit autoupdate`,
    pitfalls: [
      "The first run downloads and builds every hook environment — it needs network access.",
      "--no-verify skips the hooks; use it sparingly and never as a habit.",
      "Keep hook versions pinned, and autoupdate in a separate, reviewed commit.",
    ],
  },
  pipx: {
    install: "pip install pipx",
    usage: `pipx install ruff
pipx install httpie
pipx run --spec cowsay moo
pipx list`,
    pitfalls: [
      "pipx installs applications, not libraries — never pipx install requests.",
      "The app directory must be on PATH; pipx ensurepath prints what to add.",
      "Each app gets its own venv, so disk usage grows with every tool you add.",
    ],
  },
  Jupyter: {
    install: "pip install jupyterlab",
    usage: `jupyter lab
# In a notebook:
%pip install requests
!subprocess.run(["nmap", "-sV", "localhost"])`,
    pitfalls: [
      "Kernels keep running after you close the browser and hold memory — check the running kernels list.",
      "Notebook state is invisible in version control; restart-and-run-all before you trust a result.",
      "Use %pip inside a notebook, not the system pip, or you install into the wrong environment.",
    ],
  },
  mypy: {
    install: "pip install mypy",
    usage: `mypy src/
mypy --strict src/
mypy --ignore-missing-imports src/`,
    pitfalls: [
      "Third-party packages without stubs produce false errors — add types-* stubs or ignore_missing_imports.",
      "Strict mode is noisy on day one; enable it per-module and grow coverage.",
      "mypy checks types, not runtime behaviour — it will not catch a wrong algorithm.",
    ],
  },
  Marimo: {
    install: "pip install marimo",
    usage: `marimo edit notebook.py
marimo run notebook.py
marimo export html notebook.py -o out.html`,
    pitfalls: [
      "Cells re-run in dependency order, not top to bottom — a cell cannot rely on a variable defined later.",
      "It is not Jupyter: no hidden state, so a cell that reads undefined state errors instead of silently using an old value.",
      "Export to HTML before sharing; the notebook server is not a public site.",
    ],
  },

  /* ───── Recon & OSINT ───── */
  Nmap: {
    install: "sudo apt install nmap        # or: brew install nmap",
    usage: `nmap -sV -sC -p- --min-rate 1000 10.0.0.0/24 -oN subnet.txt
nmap -Pn -p 443 --script ssl-enum-ciphers example.com`,
    pitfalls: [
      "Raw SYN scans need root; without it nmap falls back to a slower, noisier full connect scan.",
      "-p- scans all 65535 TCP ports — it is thorough but slow and obvious on the wire.",
      "Timing templates and fragmentation change results; avoid -T0 and -f unless you know why.",
      "Scan only networks you own or are explicitly authorised to test.",
    ],
  },
  Amass: {
    install: "go install github.com/owasp-amass/amass/v4/...@master",
    usage: `amass enum -d example.com -o subs.txt
amass enum -active -d example.com -p 443
amass db -d example.com -list`,
    pitfalls: [
      "Passive mode is the default and much safer; active mode sends DNS queries to the target's resolvers.",
      "Free API sources are heavily rate limited — expect gaps without keys.",
      "Results include CDN and parked domains; filter by CNAME and ASN before you test anything.",
    ],
  },
  Subfinder: {
    install: "go install github.com/projectdiscovery/subfinder/v2/cmd/subfinder@latest",
    usage: `subfinder -d example.com -silent -o subs.txt
subfinder -dL domains.txt -all -recursive`,
    pitfalls: [
      "Passive only — it will never find hosts that are not in public records.",
      "Most useful sources need API keys; without them you get a fraction of the results.",
      "Always resolve the names and check for wildcard DNS before assuming a host is real.",
    ],
  },
  httpx: {
    install: "go install github.com/projectdiscovery/httpx/cmd/httpx@latest",
    usage: `httpx -l subs.txt -title -status-code -tech-detect -o live.txt
httpx -u https://example.com -json -silent`,
    pitfalls: [
      "The name collides with the Python httpx library — know which one you are running.",
      "The default thread count can look like a denial of service against a small site. Tune -threads and -rl.",
      "Fingerprinting is best-effort; treat tech detection as a hint, never as proof.",
    ],
  },
  theHarvester: {
    install: "pip install theHarvester",
    usage: `theHarvester -d example.com -b all -f output.html
theHarvester -d example.com -b linkedin -l 50`,
    pitfalls: [
      "Results are noisy: parked domains, generic mail servers and stale records are common.",
      "Free source APIs are rate limited and will start returning empty results.",
      "The output often contains third-party data — check your local privacy rules before sharing it.",
    ],
  },
  "Recon-ng": {
    install: "pip install recon-ng",
    usage: `recon-ng
> set target example.com
> modules use search
> run
> show hosts`,
    pitfalls: [
      "Most modules need API keys; without them the run looks empty rather than failing loudly.",
      "The workspace state lives in ~/.recon-ng and can leak targets between engagements — clear it after.",
      "Some modules hit third-party services; check that your disclosure rules allow it.",
    ],
  },
  Shodan: {
    install: "Web service — create a free account at shodan.io to get an API key",
    usage: `curl -s "https://api.shodan.io/shodan/host/search?key=$KEY&query=ssl.cert.subject.cn:example.com"
shodan search "org:example.com"`,
    pitfalls: [
      "The free tier has strict query limits and returns fewer results than the web UI.",
      "Query syntax is unusual — a bad query returns zero results, not an error.",
      "Never upload sensitive data to a third-party scanner; you are uploading your target.",
    ],
  },
  SpiderFoot: {
    install: "pip install spiderfoot",
    usage: `spiderfoot -s example.com -m sfp_dns -m sfp_robots -o results.json
spiderfoot -s example.com -M all -o out.json`,
    pitfalls: [
      "Running every module is slow and hits dozens of third-party APIs at once.",
      "A full run touches many external services — check your rules of engagement first.",
      "Results include noise from certificate transparency and other people's misconfigurations.",
    ],
  },
  Sherlock: {
    install: "pip install sherlock-project",
    usage: `sherlock someusername
sherlock --site github --site gitlab someusername --json out.json`,
    pitfalls: [
      "Common usernames produce false positives — always confirm the profile exists and fits.",
      "It checks hundreds of sites, so expect rate limits and some failed lookups.",
      "Use it for accounts you own or have permission to investigate.",
    ],
  },
  Maltego: {
    install: "Download the desktop client from maltego.com (Community edition is free)",
    usage: `Open Maltego → New Tab → Domain → enter example.com
Run "DNS Public Records" transform, then pivot on the resolved IP`,
    pitfalls: [
      "The Community edition caps transform runs per day — batch your pivots.",
      "Graphs grow fast; a single pivot can pull in thousands of unrelated nodes.",
      "Maltego's own cloud services are a data-exposure consideration; use the local transform engine for sensitive work.",
    ],
  },

  /* ───── Web app security ───── */
  "Burp Suite": {
    install: "Download the Community jar, then: java -jar burpsuite_community.jar",
    usage: `java -jar burpsuite_community.jar
# Proxy: 127.0.0.1:8080 → add the Burp CA certificate to your browser
# Then intercept requests and replay them with Intruder`,
    pitfalls: [
      "The Community edition has no scanner — use it as a proxy and pair it with ZAP or Nuclei.",
      "You must install the Burp CA certificate in the browser, or HTTPS requests fail with a certificate error.",
      "Intruder on a large wordlist is slow; set the thread count and match conditions deliberately.",
    ],
  },
  "OWASP ZAP": {
    install: "docker run -p 8080:8080 ghcr.io/zaproxy/zaproxy:stable",
    usage: `docker run -p 8080:8080 -i ghcr.io/zaproxy/zaproxy:stable -cmd "ascan \\
  -u https://target -r passive_scan-wait=60 -w out.html"

zap-baseline.py -t https://target -r zap-report.html`,
    pitfalls: [
      "The active scan is noisy and will change state on the target — get written scope and a safe environment first.",
      "It needs a JVM and about 2 GB of RAM; give it more or it will be killed.",
      "Baseline scanning is passive and is the right default for an unknown target.",
    ],
  },
  Nuclei: {
    install: "go install github.com/projectdiscovery/nuclei/v3/cmd/nuclei@latest",
    usage: `nuclei -l live.txt -severity high,critical -rl 50 -o findings.txt
nuclei -u https://target -t http/exposures/ -stats`,
    pitfalls: [
      "Templates change constantly — run `nuclei -update-templates` regularly and pin versions in CI.",
      "Always set -rate-limit; the default can flood a small target.",
      "Many templates are authenticated or destructive — read the template before running it on anything but a lab.",
    ],
  },
  ffuf: {
    install: "go install github.com/ffuf/ffuf/v2@latest",
    usage: `ffuf -u https://target/FUZZ -w wordlist.txt -mc 200,204,301,302,307,401,403,405
ffuf -u https://target/?id=FUZZ -w ids.txt -e .html
ffuf -u https://target -H "Host: FUZZ.vhost.local" -w hosts.txt -mc 200`,
    pitfalls: [
      "Auto-calibration can filter out real findings — disable it with -ac when you get zero results.",
      "Without -mc every response counts, so the output is unreadable. Always set a match code.",
      "Set -rate or -t so you do not hammer the target; large wordlists otherwise look like an attack.",
    ],
  },
  Gobuster: {
    install: "go install github.com/OJ/gobuster/v3@latest",
    usage: `gobuster dir -u https://target -w wordlist.txt -x html,php -t 20
gobuster vhost -u https://target -w hosts.txt
gobuster dns -d example.com -w subdomains.txt`,
    pitfalls: [
      "429 responses mean you are going too fast — lower the thread count.",
      "Wildcard DNS and catch-all pages create thousands of false positives; check for a stable response first.",
      "The default wordlist is small; point it at a real list from SecLists for real coverage.",
    ],
  },
  sqlmap: {
    install: "pip install sqlmap   # or: git clone https://github.com/sqlmapproject/sqlmap",
    usage: `sqlmap -u "https://target/page?id=1" --batch --level=3 --risk=2
sqlmap -r request.txt --batch --dump -p id`,
    pitfalls: [
      "Never run it against production without written authorisation — it modifies data and can take over a database.",
      "It is noisy in the application logs, which is how defenders catch it.",
      "Use --level/--risk deliberately: higher values mean more requests and more risk to the target.",
    ],
  },
  Nikto: {
    install: "sudo apt install nikto",
    usage: `nikto -h https://target -nointeractive
nikto -h https://target -Tuning 0123456789abcde -maxtime 10m`,
    pitfalls: [
      "The signature database is old, so it reports outdated software that may be long fixed — verify every finding.",
      "Expect many false positives and noisy output; use -Tuning to select the checks you care about.",
      "It sends a lot of requests; respect the target's capacity and your scope.",
    ],
  },
  WPScan: {
    install: "gem install wpscan   # then: wpscan --api-token YOUR_TOKEN",
    usage: `wpscan --url https://target --enumerate vp --plugins-detection mixed
wpscan --url https://target --passwords /usr/share/seclists/Passwords/Common-Credentials/10-million-password-list-top-1000.txt`,
    pitfalls: [
      "The vulnerability database needs a paid API token — without it you only get fingerprinting and enumeration.",
      "Password brute forcing against a live site is an attack; only do it with authorisation.",
      "Plugin enumeration against a big site generates a lot of requests; set --request-timeout and be patient.",
    ],
  },
  Caido: {
    install: "Download the desktop app from caido.io (community edition available)",
    usage: `1. Set the browser proxy to 127.0.0.1:8080
2. Install the Caido certificate
3. Use "Scan" for passive discovery, "Logs" to review requests`,
    pitfalls: [
      "Certificate installation differs per browser and OS — budget time for it.",
      "Some paid features (team sharing, advanced scanning) are not in the free tier.",
      "Intercepting TLS traffic means handling other people's data on your machine.",
    ],
  },
  mitmproxy: {
    install: "pip install mitmproxy",
    usage: `mitmweb --listen-host 127.0.0.1 --listen-port 8080 --set block_global=false
# Scriptable:
from mitmproxy import http

def request(flow: http.HTTPFlow):
    if "/api/" in flow.request.path:
        print(flow.request.url)`,
    pitfalls: [
      "Applications that pin certificates will refuse to connect — you need a pinning bypass.",
      "Decrypting HTTPS requires installing the mitmproxy CA on every device you test.",
      "Addon scripts run on every request; a slow script makes the whole proxy slow.",
    ],
  },

  /* ───── Network & traffic ───── */
  Wireshark: {
    install: "sudo apt install wireshark",
    usage: `tshark -r capture.pcap -Y "http.request" -T fields -e http.host -e http.request.uri
tshark -r capture.pcap -Y "tls.handshake.extensions_server_name" -T fields -e tls.handshake.extensions_server_name`,
    pitfalls: [
      "tshark is faster than the GUI for large captures — filter early with -Y.",
      "The GUI needs capture permissions; on Linux it usually means adding your user to the wireshark group.",
      "Modern TLS hides payloads, so most of what you see is metadata unless you have the session keys.",
    ],
  },
  tcpdump: {
    install: "sudo apt install tcpdump",
    usage: `sudo tcpdump -i eth0 -w capture.pcap 'tcp port 443 and host 10.0.0.5'
sudo tcpdump -i any -n 'udp port 53' -A | head -50`,
    pitfalls: [
      "Needs root or CAP_NET_RAW.",
      "The default buffer can overflow on a busy link and silently drop packets — use -B and -s.",
      "-A prints ASCII, which is quick but mangles binary. Save with -w and open the file in Wireshark.",
    ],
  },
  Zeek: {
    install: "sudo apt install zeek",
    usage: `zeek -r capture.pcap
cat conn.log
zeek -r capture.pcap "extract_files"`,
    pitfalls: [
      "Zeek uses a lot of memory on big captures — split the pcap or filter it first.",
      "conn.log uses TAB-separated fields with an #fields header; parse it, do not eyeball it.",
      "Custom scripts need zeek-python and a recompile of the policy scripts.",
    ],
  },
  Suricata: {
    install: "sudo apt install suricata",
    usage: `sudo suricata -r capture.pcap -l output/
jq -r 'select(.event_type=="alert") | [.alert.signature, .src_ip, .dest_ip] | @tsv' output/eve.json`,
    pitfalls: [
      "The ruleset must be updated regularly — an outdated ruleset misses everything.",
      "Read eve.json; the fast.log text output is far less useful for triage.",
      "Suricata in alert mode drops packets to keep up; the eve log is complete, the packets are not.",
    ],
  },
  "Aircrack-ng": {
    install: "sudo apt install aircrack-ng",
    usage: `sudo airmon-ng start wlan0
sudo airodump-ng wlan0mon
sudo aireplay-ng -0 5 -a 00:11:22:33:44:55 wlan0mon
sudo aircrack-ng -w wordlist.txt capture-01.cap`,
    pitfalls: [
      "Only ever use this on networks you own or have explicit written permission to test.",
      "Monitor mode needs a chipset with driver support — not every built-in Wi-Fi chip can do it.",
      "Modern WPA3 networks are not crackable with a wordlist the way WPA2 is.",
    ],
  },
  Bettercap: {
    install: "go install github.com/bettercap/bettercap/v2@latest",
    usage: `sudo bettercap -eval
sudo bettercap -eval -targets 10.0.0.0/24`,
    pitfalls: [
      "Requires root and raw socket access for most of its modules.",
      "HTTPS interception needs the bettercap CA installed on the target device.",
      "MITM and Wi-Fi modules affect every device on the segment — use a lab, not an office.",
    ],
  },

  /* ───── Exploitation & red team ───── */
  Metasploit: {
    install: "sudo apt install metasploit-framework   # or use the official installer",
    usage: `msfconsole -q -x "use exploit/multi/handler; set LHOST 10.0.0.2; set RHOSTS 10.0.0.5; run"

msfconsole -q -x "use auxiliary/scanner/smb/smb_version; set RHOSTS 10.0.0.0/24; run"`,
    pitfalls: [
      "Modules encode assumptions about the target; a successful exploit still needs manual verification.",
      "Staged payloads leave network traces — consider stageless or encrypted channels for covert work.",
      "Always confirm you are pointed at the right target; the framework will happily shoot the wrong host.",
    ],
  },
  "Kali Linux": {
    install: "Download the ISO or VM image from kali.org, verify the SHA256, then install",
    usage: `sudo apt update && sudo apt full-upgrade
sudo apt install -y <tool>
# Snapshot the VM before testing`,
    pitfalls: [
      "Never install Kali on your daily-driver machine — it pushes aggressive kernel and network settings.",
      "Snapshot the VM before each engagement so you can roll back after a messy test.",
      "Its package set is huge and updates are frequent; pin versions when you need reproducibility.",
    ],
  },
  Sliver: {
    install: "Download the release binary for your platform from the GitHub releases page",
    usage: `./sliver-server generate -o ./server.cert -p 8443
./sliver-server --server-key server.key --server-cert server.cert
./sliver-client --ca server.cert`,
    pitfalls: [
      "The default C2 traffic is recognisable — always use an HTTPS listener with a valid certificate.",
      "Generate a separate certificate per implant or operation.",
      "Treat the C2 server as a high-value asset; it holds every key to every implant.",
    ],
  },
  BloodHound: {
    install: "pip install bloodhound   # collector: download SharpHound from the GitHub releases",
    usage: `# On a domain-joined Windows host (elevated):
SharpHound.exe -CollectionMethod All -ComputerName dc01 -FileName bloodhound.zip

# In the GUI:
Menu → File → Import BloodHound JSON file → upload bloodhound.zip`,
    pitfalls: [
      "SharpHound needs admin rights on the machine you collect from.",
      "Query syntax is unforgiving: a typo silently returns an empty graph.",
      "The data is a snapshot — permissions change, so re-collect regularly.",
    ],
  },
  "Atomic Red Team": {
    install: "git clone https://github.com/redcanaryco/atomic-red-team.git",
    usage: `Invoke-AtomicTest T1082 -ShowDetails
Invoke-AtomicTest T1082 -TestGuids
# Or from the repo:
python3 atomics.py T1082`,
    pitfalls: [
      "These tests actually execute techniques — run them only in a disposable environment.",
      "A test that 'passes' may have had no effect; verify with a real detection signal.",
      "Some tests require specific configurations and will fail noisily on a default Windows install.",
    ],
  },
  "MITRE ATT&CK": {
    install: "Reference knowledge base — use the website, or the STIX/TAXII data set",
    usage: `# Map a finding to a technique:
T1190 — Exploit Public-Facing Application (Initial Access)

# Download the matrix as JSON for offline use:
curl -o enterprise-attack.json https://raw.githubusercontent.com/mitre/cti/master/enterprise-attack/enterprise-attack.json`,
    pitfalls: [
      "Technique IDs shift between versions — always record the version you used.",
      "ATT&CK describes behaviour, not tools; one technique has many valid implementations.",
      "It is not a checklist for attackers — using it as one is how defenders end up with blind spots.",
    ],
  },

  /* ───── Password & crypto ───── */
  Hashcat: {
    install: "sudo apt install hashcat   # GPU drivers are required for real speed",
    usage: `hashcat -m 0 hashes.txt /usr/share/seclists/Passwords/Leaked-Databases/rockyou.txt
hashcat -m 1000 ntlm.txt wordlist.txt --potfile-path=./hashcat.pot
hashcat -m 22000 wallet.hash`,
    pitfalls: [
      "The -m mode must match the hash type exactly: 0 is MD5, 1000 is NTLM, 22000 is a bitcoin wallet.",
      "Without a supported GPU and driver it falls back to CPU and becomes painfully slow.",
      "A --potfile makes repeat runs instant — keep it, and never share it publicly.",
    ],
  },
  "John the Ripper": {
    install: "sudo apt install john",
    usage: `john --format=NT hashes.txt --wordlist=rockyou.txt
john --show hashes.txt
john --format=raw-md5 --rules hashes.txt`,
    pitfalls: [
      "Many formats need the jumbo wordlists for real coverage.",
      "Always check --show for cracked hashes before starting a new run.",
      "Cracking is CPU-bound; run it on hardware you are allowed to use.",
    ],
  },
  Hydra: {
    install: "sudo apt install hydra",
    usage: `hydra -l admin -P passwords.txt ssh://10.0.0.5 -t 4 -f
hydra -L users.txt -p 'admin' ftp://10.0.0.5 -t 4`,
    pitfalls: [
      "Repeated failures lock accounts on most systems — use -f to stop at the first hit and low -t.",
      "It is loud in the logs; that is exactly how defenders spot it.",
      "Only test logins you own or are explicitly authorised to test.",
    ],
  },
  SecLists: {
    install: "sudo git clone https://github.com/danielmiessler/SecLists /usr/share/seclists",
    usage: `ffuf -u https://target/FUZZ -w /usr/share/seclists/Discovery/Web-Content/common.txt
wfuzz -z file,/usr/share/seclists/Discovery/Web-Content/directory-list-2.3-medium.txt`,
    pitfalls: [
      "It is enormous — always pick the smallest list that fits the job.",
      "Giant wordlists against a live site will trip rate limits and look like an attack.",
      "Keep it updated, but review new entries — some lists contain noisy junk.",
    ],
  },
  CyberChef: {
    install: "Runs in the browser — open gchq.github.io/CyberChef (or self-host the offline build)",
    usage: `1. Paste the input into the top box
2. Drag "From Base64" → "To Hex" onto the canvas
3. Set the delimiter argument (e.g. 10 for base64) and click "To Base64"`,
    pitfalls: [
      "The hosted version is a web page — for sensitive data use the offline build or the Docker image.",
      "Operations that take a delimiter need the argument set, or you get a plausible but wrong result.",
      "It is great for decoding and simple crypto, but it is not a substitute for real key management.",
    ],
  },
  Bitwarden: {
    install: "Install the browser extension or desktop app, or: pip install bitwarden",
    usage: `# Create a strong master password and enable 2FA.
# Store one unique generated password per site.
# Use the CLI:
bw get password github.com --session $BW_SESSION
bw list items --search "example" | jq -r '.[].login.username'`,
    pitfalls: [
      "The master password is the single point of failure — make it long and memorable, and enable 2FA.",
      "It is a cloud service; if you need zero-knowledge hosting, self-host the server.",
      "Never paste secrets into a web vault from a machine you do not trust.",
    ],
  },

  /* ───── RE & forensics ───── */
  Ghidra: {
    install: "Download from ghidra-sre.org and install JDK 17+ (the bundled JRE is enough)",
    usage: `analyzeHeadless /tmp/ghidra-project MyProj -import ./target.bin -postScript Decompile.java

# In the GUI: File → New Project → CodeBrowser → search for "main"`,
    pitfalls: [
      "It needs JDK 17 or newer — an older JRE fails with a confusing error at startup.",
      "Large or stripped binaries can take hours; use the -import timeout option for scripted runs.",
      "Auto-analysis is a starting point — always confirm the decompiled logic against the disassembly.",
    ],
  },
  Radare2: {
    install: "sudo apt install radare2",
    usage: `r2 -A ./target
> afl            # list functions
> pdf @ main     # print the main function
> axt @@ sym.*   # find cross-references

r2 -A -c "afl" -q ./target`,
    pitfalls: [
      "Auto-analysis guesses wrong on obfuscated code — verify the control flow manually.",
      "The default disassembly is Intel-flavoured; set asm.arch and asm.bits for the right target.",
      "It is powerful but terse; a GUI such as Cutter or Ghidra is faster for real analysis work.",
    ],
  },
  Cutter: {
    install: "Download from cutter.re (Linux builds are AppImage or .deb)",
    usage: `1. Open Cutter → Open a binary
2. Use the "Functions" view to navigate
3. The Decompiler pane uses Ghidra's decompiler engine`,
    pitfalls: [
      "The decompiler needs the Ghidra plugin data files bundled with the build — a broken install shows an empty pane.",
      "Very large binaries make the UI crawl; filter the function list early.",
      "It wraps radare2, so its analysis is only as good as radare2's.",
    ],
  },
  "Volatility 3": {
    install: "pip install volatility3",
    usage: `python3 vol.py -f memory.dmp windows.info
python3 vol.py -f memory.dmp windows.pslist
python3 vol.py -f memory.dmp windows.cmdline`,
    pitfalls: [
      "Symbols differ per OS build — always specify the right symbol table or results are empty.",
      "Recent versions use a symbol packs directory; a missing pack means the plugin silently finds nothing.",
      "Capture memory carefully: writing the image can alter the machine's state and change the evidence.",
    ],
  },
  Autopsy: {
    install: "Download from autopsy.com and install the Sleuth Kit and JRE dependencies",
    usage: `1. File → New Case → add an image or disk
2. Let the ingest modules run (hash lookup, file carving, keyword search)
3. Review results in the "Interesting Files" and "File Types" nodes`,
    pitfalls: [
      "Ingest is slow — hours for a large image. Budget for it.",
      "Mount images read-only; writing to the evidence changes it.",
      "Hash lookup needs internet access and may be blocked by policy, so some identification will be missing.",
    ],
  },
  YARA: {
    install: "sudo apt install yara",
    usage: `rule Suspicious_PowerShell {
    strings:
        $a = "IEX (New-Object Net.WebClient)" nocase
    condition:
        $a
}

yara -r rules.yar suspicious/`,
    pitfalls: [
      "Bad rules produce false positives; test every rule against known-good and known-bad files.",
      "Text strings do not match encrypted or packed content — combine with entropy checks.",
      "Keep rules version-controlled and versioned; a rule set is operational intelligence.",
    ],
  },
  VirusTotal: {
    install: "Web service at virustotal.com — API keys available on paid tiers",
    usage: `# Look up a hash you already have (does not upload the file):
curl -s "https://www.virustotal.com/api/v3/files/$SHA256" -H "x-apikey: $VT_KEY"

# Submit a file for analysis:
curl -X POST "https://www.virustotal.com/api/v3/files" \\
  -H "x-apikey: $VT_KEY" -F "file=@sample.bin"`,
    pitfalls: [
      "Uploading a file shares it with the vendor and other customers — never upload confidential or proprietary samples.",
      "Look up by hash first; it is private and free.",
      "Detection counts are crowd-sourced, so a low score does not mean a file is safe.",
    ],
  },

  /* ───── SAST / SCA / Secrets ───── */
  Semgrep: {
    install: "pip install semgrep",
    usage: `semgrep --config=p/owasp-top-ten src/
semgrep --config=auto --sarif --output semgrep.sarif src/
semgrep --config p/python src/ --error`,
    pitfalls: [
      "Community rules are good but the Pro ruleset is where the depth is; know what you are getting.",
      "Scan only the code you own — set --exclude and keep the target list tight.",
      "A finding is a prompt to investigate, not a verdict; triage with --severity.",
    ],
  },
  SonarQube: {
    install: "docker run -d -p 9000:9000 sonarqube:lts-community",
    usage: `docker run --rm -v "$(pwd):/usr/src" sonarsource/sonar-scanner-cli \\
  -Dsonar.projectKey=my-app -Dsonar.host.url=http://localhost:9000 \\
  -Dsonar.token=$SONAR_TOKEN`,
    pitfalls: [
      "It needs at least 4 GB of RAM; with less it will crash during analysis.",
      "Establish a baseline before turning on quality gates, or existing debt fails every build.",
      "Community edition cannot branch analysis — pull requests are analysed on the main branch only.",
    ],
  },
  Bandit: {
    install: "pip install bandit",
    usage: `bandit -r src/ -ll -f json -o bandit.json
bandit -r src/ -s B101,B404   # skip specific tests
bandit -r src/ -t -f screen`,
    pitfalls: [
      "It flags assert and hardcoded passwords — both are usually fine in test files, so exclude them.",
      "Bandit analyses one file at a time and misses cross-file data flow.",
      "Fix findings rather than suppressing them; a # nosec comment should come with a reason.",
    ],
  },
  "pip-audit": {
    install: "pip install pip-audit",
    usage: `pip-audit -r requirements.txt
pip-audit --local                 # audit the current environment
pip-audit -r requirements.txt --format=json`,
    pitfalls: [
      "It needs network access to fetch the advisory database — use --cache-dir in CI to avoid repeat downloads.",
      "It only knows about published advisories; a vulnerable package with no CVE will pass.",
      "Audit lock files, not just requirements.txt, so you catch the exact resolved versions.",
    ],
  },
  "Safety CLI": {
    install: "pip install safety",
    usage: `safety check --full-report
safety check -r requirements.txt --json > safety.json
safety scan --paths ./env`,
    pitfalls: [
      "The free database tier covers fewer CVEs than paid — do not read a clean result as 'no vulnerabilities'.",
      "Database updates lag new advisories; run it more than once, not just in CI.",
      "It works on the resolved environment, so pin and audit lock files for reproducible results.",
    ],
  },
  Gitleaks: {
    install: "go install github.com/gitleaks/gitleaks/v8@latest",
    usage: `gitleaks detect --source . --redact --report-format json --report-path leaks.json
gitleaks git --repo-path . --log-opts="--all"   # scan full history

# Custom rules in .gitleaks.toml`,
    pitfalls: [
      "Scanning only the working tree misses secrets deleted in past commits — always scan the git history.",
      "The default ruleset has false positives on example and test values; add allowlists.",
      "Redact reports before sharing them; a leak report is itself a secret.",
    ],
  },
  TruffleHog: {
    install: "go install github.com/trufflesecurity/trufflehog/v3@latest",
    usage: `trufflehog git file://. --only-verified --json
trufflehog filesystem . --since-commit HEAD~50
trufflehog github --org=myorg --only-verified`,
    pitfalls: [
      "Verification makes live network calls to the provider — it is accurate but slow and noisy.",
      "Scan the full history, not just the current tree, and use --since-commit to keep the window sane.",
      "Treat the output as live credentials: rotate anything verified, do not just delete the commit.",
    ],
  },
  Bearer: {
    install: "Download the release binary from github.com/Bearer/bearer",
    usage: `bearer scan .
bearer scan --format json --output bearer.json .
bearer scan --skip-path ./vendor`,
    pitfalls: [
      "Reports data flows, not just patterns — expect more findings and more triage work.",
      "It needs a licence key for some features; the open-source scan still works.",
      "Scan only repositories you are authorised to assess.",
    ],
  },
  Graudit: {
    install: "git clone https://github.com/wireghoul/graudit.git && cd graudit && sudo ./install.sh",
    usage: `graudit -s ./src
graudit -s . -c ./conf/c/default.conf
graudit -s . -c ./conf/c/java.conf`,
    pitfalls: [
      "It is grep with signatures, so it is shallow — no data flow, no cross-file reasoning.",
      "Use it as a fast pre-filter, then a proper SAST tool for the real findings.",
      "Expect false positives on frameworks and generated code.",
    ],
  },
  Horusec: {
    install: "Download the release binary from github.com/ZupIT/horusec",
    usage: `horusec scan ./app --output ./output.json
horusec scan ./app --severity medium --by-severity
horusec scan ./app --exclude ./.git`,
    pitfalls: [
      "Its rule set overlaps heavily with other tools — you will see duplicate findings in CI.",
      "Use --severity to keep the signal-to-noise ratio workable.",
      "It has a server mode for dashboards; that adds infrastructure you have to maintain and secure.",
    ],
  },
  "OWASP Dependency-Check": {
    install: "Download the CLI, install Java 11+, and get a free NVD API key from nvd.nist.gov",
    usage: `dependency-check --scan . --format HTML --out reports/
dependency-check --scan ./app --noupdate --skipTestScope`,
    pitfalls: [
      "Without an NVD API key the first data sync takes hours; with one it takes minutes.",
      "The database is large — cache it between builds instead of downloading every run.",
      "It flags false positives on libraries it cannot fingerprint; allowlist by CVE with a reason.",
    ],
  },
  Brakeman: {
    install: "gem install brakeman",
    usage: `brakeman -q -w
brakeman --no-pager --format json -o brakeman.json
brakeman --ignore-config config/brakeman.ignore`,
    pitfalls: [
      "It only understands Rails — a Sinatra or Django app gets little coverage.",
      "It misses issues that span a controller and a background job.",
      "Keep the ignore file in version control and require a reason for each entry.",
    ],
  },
  gosec: {
    install: "go install github.com/securego/gosec/v2/cmd/gosec@latest",
    usage: `gosec ./...
gosec -fmt=json -out=gosec.json ./...
gosec -exclude=G404 ./...   # suppress noisy weak-random rules`,
    pitfalls: [
      "G404 (math/rand) fires constantly and is often a false positive — exclude it deliberately, not by reflex.",
      "It analyses the AST, so code built through reflection or templates slips past.",
      "Run it in CI alongside a dependency scanner; the two find different classes of bug.",
    ],
  },
  "ESLint security plugin": {
    install: "npm install --save-dev eslint eslint-plugin-security eslint-config-security",
    usage: `// .eslintrc.json
{ "extends": ["eslint:recommended", "plugin:security/recommended"] }

npx eslint . --max-warnings 0`,
    pitfalls: [
      "Several rules are noisy — detect-object-injection and detect-non-literal-fs-filename need tuning per codebase.",
      "It only works on JavaScript and TypeScript; other languages need their own tooling.",
      "It catches unsafe patterns, not unsafe logic. A passing lint run is not a security review.",
    ],
  },

  /* ───── Cloud, container & IaC ───── */
  Trivy: {
    install: "brew install trivy   # or: docker run aquasec/trivy image alpine:latest",
    usage: `trivy image nginx:latest
trivy fs --scanners vuln,secret,misconfig .
trivy config terraform/
trivy k8s --report all cluster/`,
    pitfalls: [
      "The vulnerability database needs updating — run --download-db-only in CI and cache it.",
      "It scans what is in the image, not what is actually deployed and running.",
      "Severity counts can be dominated by base-image CVEs that are not reachable — triage by reachability.",
    ],
  },
  Checkov: {
    install: "pip install checkov",
    usage: `checkov -d terraform/
checkov -d . --framework dockerfile kubernetes cloudformation
checkov -d terraform/ --skip-check CKV_AWS_18 --output json`,
    pitfalls: [
      "It flags a lot of opinionated defaults; decide which checks are actually your policy.",
      "Suppress with a .checkov.yaml skip list and a reason, not by blanket --skip-check.",
      "It reads static config only — it cannot see what the live cloud account actually looks like.",
    ],
  },
  Prowler: {
    install: "pip install prowler",
    usage: `prowler aws account
prowler azure subscription --subscription-id $SUB_ID
prowler gcp project --project-id $PROJECT_ID
prowler aws account --compliance cis_aws_benchmark_v1.5.0`,
    pitfalls: [
      "It needs credentials with read access — use a dedicated audit role, never an admin key.",
      "Some checks need extra permissions and will show as errors rather than clean.",
      "It reports on the live account, so schedule it and diff results over time to find drift.",
    ],
  },
  ScoutSuite: {
    install: "pip install scoutsuite",
    usage: `scoutsuite aws
scoutsuite azure
scoutsuite gcp
scoutsuite aws --reporter json --output scout.json`,
    pitfalls: [
      "It is slow on large accounts because it queries a lot of API endpoints.",
      "It shows posture rather than exploitable risk — treat output as a starting point for triage.",
      "Run it with read-only credentials from a dedicated role.",
    ],
  },
  "kube-bench": {
    install: "kubectl apply -f https://raw.githubusercontent.com/aquasecurity/kube-bench/master/kube-bench/run.sh",
    usage: `# Inside the cluster:
kubectl exec -it pod-name -- /usr/local/bin/kube-bench master
kube-bench node

# Locally against a kubeconfig:
kube-bench --benchmark cis-1.23 master`,
    pitfalls: [
      "It must run inside the cluster to test the real node configuration.",
      "Some CIS checks are opinionated and will fail on clusters that are fine in practice.",
      "The benchmark versions matter — match the check to your Kubernetes version.",
    ],
  },
  Falco: {
    install: "helm install falco falcosecurity/falco --namespace falco --create-namespace",
    usage: `# Watch events live:
kubectl -n falco logs -f falco-falco

# Or get alerts as JSON:
kubectl -n falco port-forward svc/falco-falcoservice 8765
curl http://localhost:8765/containers`,
    pitfalls: [
      "The default rule set is noisy — tune it to your environment before trusting it.",
      "Falco needs kernel access; the eBPF driver is preferred but has its own compatibility limits.",
      "An alert means behaviour was seen, not that it was malicious — you still need triage.",
    ],
  },
  Grype: {
    install: "go install github.com/anchore/grype/cmd/grype@latest",
    usage: `grype dir:.
grype image alpine:latest
grype sbom.json
grype dir:. --fail-on critical`,
    pitfalls: [
      "The vulnerability database downloads on first run — cache it in CI.",
      "It matches by package metadata, so vendored or statically linked code can be misidentified.",
      "CVE counts are not risk; combine with reachability and whether the code path is exposed.",
    ],
  },
};
