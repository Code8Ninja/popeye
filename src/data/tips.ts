import type { Tip } from "./types";

export const tipCategories = ["Pythonic", "Productivity", "Performance", "Debugging", "Security", "Tooling"] as const;

export const tips: Tip[] = [
  {
    id: "walrus",
    title: "Walrus operator: assign and test in one step",
    category: "Pythonic",
    body: "Python 3.8+ lets you assign inside expressions. Perfect for read loops and regex matches.",
    code: `import re
if (m := re.search(r"v(\\d+)\\.(\\d+)", "release v3.12")):
    print(m.group(1), m.group(2))

with open("big.bin", "rb") as f:
    while chunk := f.read(8192):
        process(chunk)`,
  },
  {
    id: "fstring-debug",
    title: "f-string debugging with =",
    category: "Debugging",
    body: "Add = after the variable and f-strings print both the expression and its value. Faster than writing print labels.",
    code: `user, total = "ada", 42.5
print(f"{user=} {total=:.1f}")
# user='ada' total=42.5

import datetime as dt
print(f"{dt.datetime.now():%A, %d %B %Y}")`,
  },
  {
    id: "pathlib",
    title: "Use pathlib instead of os.path",
    category: "Pythonic",
    body: "Object-oriented paths that work on every OS. Read, write, glob and join with readable operators.",
    code: `from pathlib import Path

cfg = Path.home() / ".config" / "myapp" / "settings.json"
cfg.parent.mkdir(parents=True, exist_ok=True)
cfg.write_text('{"theme": "dark"}')
for py in Path(".").rglob("*.py"):
    print(py.stem, py.stat().st_size)`,
  },
  {
    id: "dataclass",
    title: "dataclasses replace boilerplate classes",
    category: "Pythonic",
    body: "Get __init__, __repr__ and __eq__ for free. Add frozen=True for immutability and slots=True for lower memory.",
    code: `from dataclasses import dataclass, field

@dataclass(slots=True, frozen=True)
class Task:
    title: str
    priority: int = 3
    tags: tuple[str, ...] = ()

print(Task("Ship it", tags=("work",)))`,
  },
  {
    id: "enumerate-zip",
    title: "enumerate, zip and unpacking",
    category: "Pythonic",
    body: "Never use range(len(x)). Combine enumerate and zip for clean, bug-free loops.",
    code: `names  = ["ana", "bo", "cy"]
scores = [91, 78, 85]
for rank, (n, s) in enumerate(zip(names, scores), start=1):
    print(rank, n, s)

first, *middle, last = [1, 2, 3, 4, 5]
a, b = b, a        # swap without temp`,
  },
  {
    id: "lru-cache",
    title: "Memoize slow functions with one line",
    category: "Performance",
    body: "functools.cache stores results for repeated calls. Turns exponential recursion into linear time.",
    code: `from functools import cache

@cache
def fib(n: int) -> int:
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(200))           # instant
print(fib.cache_info())`,
  },
  {
    id: "generators",
    title: "Generators keep memory flat",
    category: "Performance",
    body: "Process million-line files lazily. A generator expression uses a constant amount of RAM.",
    code: `def read_errors(path):
    with open(path) as f:
        for line in f:
            if "ERROR" in line:
                yield line.rstrip()

total = sum(1 for _ in read_errors("app.log"))   # no list built
print(total, "errors")`,
  },
  {
    id: "concurrency",
    title: "Parallelise I/O with ThreadPoolExecutor",
    category: "Performance",
    body: "Network-bound tasks (HTTP, DNS, file downloads) speed up 10x with threads. Use ProcessPoolExecutor for CPU-bound work.",
    code: `from concurrent.futures import ThreadPoolExecutor
import requests

urls = [f"https://httpbin.org/delay/1?i={i}" for i in range(10)]
with ThreadPoolExecutor(max_workers=10) as pool:
    codes = list(pool.map(lambda u: requests.get(u).status_code, urls))
print(codes)    # ~1 second instead of ~10`,
    notes: [
      "httpbin.org is a public HTTP testing service. Its /delay/<seconds> endpoint simply waits before replying, which is exactly what you need to simulate a slow API and see whether your code overlaps the waits or serialises them.",
      "Do not benchmark against a public service — network jitter and the server's own rate limits will lie to you. Spin up a local delay instead: run a tiny server with time.sleep(1) in the handler, or use aiohttp's own test server, and point the same script at 127.0.0.1.",
      "The rule of thumb: threads for I/O-bound work, processes for CPU-bound work. If your task spends its time waiting on a socket, more threads help; if it burns CPU, more threads actually make it slower because of the GIL.",
    ],
  },
  {
    id: "timeit",
    title: "Measure before you optimise",
    category: "Performance",
    body: "Use timeit for micro-benchmarks and cProfile to find real bottlenecks. Guessing is slow.",
    code: `import timeit
print(timeit.timeit("[i*i for i in range(1000)]", number=2000))

# profile a whole script from the shell:
#   python -m cProfile -s cumtime myscript.py | head -20`,
  },
  {
    id: "breakpoint",
    title: "breakpoint(): the built-in debugger",
    category: "Debugging",
    body: "Drop into pdb anywhere. Use n/s/c to step, p var to print, and l to list code. Set PYTHONBREAKPOINT=0 to disable everywhere.",
    code: `def compute(data):
    total = 0
    for x in data:
        breakpoint()          # execution pauses here
        total += x ** 2
    return total

# After a crash, inspect the failure:
#   python -m pdb -c continue script.py`,
  },
  {
    id: "traceback-rich",
    title: "Pretty tracebacks in two lines",
    category: "Debugging",
    body: "Rich shows local variables for each stack frame so you can read the bug instead of hunting it.",
    code: `from rich.traceback import install
install(show_locals=True)

def divide(a, b):
    return a / b
divide(1, 0)`,
  },
  {
    id: "logging",
    title: "Stop using print - configure logging",
    category: "Debugging",
    body: "Levels, timestamps and file handlers with three lines. Switch verbosity without touching your code.",
    code: `import logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s %(levelname)-8s %(name)s: %(message)s",
    handlers=[logging.StreamHandler(), logging.FileHandler("app.log")],
)
log = logging.getLogger(__name__)
log.info("Started")
log.warning("Disk at %d%%", 91)`,
  },
  {
    id: "http-server",
    title: "Instant file server",
    category: "Productivity",
    body: "Share a folder on your local network, or preview static HTML, with zero setup.",
    code: `# from any terminal:
python -m http.server 8000 --directory ./site

# pretty-print JSON from a pipe:
curl -s https://api.github.com/repos/python/cpython | python -m json.tool

# one-line base64:
python -c "import base64;print(base64.b64encode(b'hello').decode())"`,
    notes: [
      "python -m http.server serves the current directory over HTTP with no extra dependency — the fastest way to preview a static site or hand a folder to a colleague on your LAN. It is read-only, has no auth, and by default it binds to all interfaces, so never run it on an untrusted network.",
      "The curl one-liner pipes any JSON response into json.tool to pretty-print it. The api.github.com/repos/<owner>/<repo> endpoint returns public repository metadata and needs no token, which makes it a handy smoke test that your network and TLS setup work. The same trick works with any JSON API: fetch it, pipe it through json.tool, and you can read the structure.",
      "For quick inspection without a network call, python -m json.tool file.json works the same way.",
    ],
  },
  {
    id: "argparse-typer",
    title: "Turn any function into a CLI",
    category: "Productivity",
    body: "Typer builds a polished command-line app from type hints: help text, validation, and shell completion included.",
    code: `import typer
app = typer.Typer()

@app.command()
def greet(name: str, times: int = 1, shout: bool = False):
    msg = f"Hello {name}"
    for _ in range(times):
        print(msg.upper() if shout else msg)

if __name__ == "__main__":
    app()      # python hi.py Ada --times 3 --shout`,
  },
  {
    id: "venv",
    title: "Always use a virtual environment",
    category: "Tooling",
    body: "Isolate each project's dependencies. uv makes it 10-100x faster than pip.",
    code: `# classic
python -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt

# modern (uv)
curl -LsSf https://astral.sh/uv/install.sh | sh
uv init myproj && cd myproj
uv add requests rich
uv run python main.py`,
    notes: [
      "uv is a fast Python package and project manager written in Rust. It replaces pip, pip-tools and virtualenv in one tool, resolves dependencies far quicker, and manages a lockfile per project.",
      "The install line downloads the official installer from astral.sh and runs it in your shell. If you would rather not pipe a remote script into your shell, download it, read it, and run it yourself — or install the standalone binary for your platform.",
      "The uv commands after that map cleanly: uv init creates a project with a pyproject.toml, uv add requests rich adds dependencies, and uv run executes your code inside the project environment without you activating anything by hand.",
    ],
  },
  {
    id: "single-file",
    title: "Self-contained scripts with inline dependencies",
    category: "Tooling",
    body: "PEP 723 lets one .py file declare its dependencies. uv run installs them in a throwaway environment, so you can share a single file.",
    code: `# /// script
# requires-python = ">=3.11"
# dependencies = ["requests", "rich"]
# ///
import requests
from rich import print
print(requests.get("https://api.github.com").json().keys())

# run it:  uv run script.py`,
    notes: [
      "PEP 723 lets a single .py file declare its own dependencies in a comment block. Any runner that understands it can build a throwaway environment for that one file and run it — no project folder, no requirements.txt, no activation step.",
      "uv run script.py reads that metadata, resolves the dependencies into a cached environment, and executes the file. The same pattern works with pipx run and with docker run using a generated requirements file.",
      "The example calls the public GitHub REST API, which needs no authentication, and prints the top-level keys of the response — a one-line check that networking, TLS and JSON parsing all work in the freshly built environment.",
    ],
  },
  {
    id: "secrets",
    title: "Never hard-code secrets",
    category: "Security",
    body: "Load credentials from environment variables or a .env file that is in .gitignore. Rotate any key that was ever committed.",
    code: `import os
from dotenv import load_dotenv   # pip install python-dotenv

load_dotenv()                    # reads .env (never commit it!)
API_KEY = os.environ["API_KEY"]  # fail loudly if missing

# .gitignore
# .env
# Scan history for leaks:  gitleaks detect --source .`,
  },
  {
    id: "secure-random",
    title: "random is NOT for security",
    category: "Security",
    body: "The random module is predictable. Use secrets for tokens, passwords, reset links and API keys.",
    code: `import secrets, hmac

token = secrets.token_urlsafe(32)     # 256-bit URL-safe token
otp   = secrets.randbelow(10**6)      # 6-digit code
print(token, f"{otp:06d}")

# constant-time comparison prevents timing attacks
hmac.compare_digest(user_supplied, stored_token)`,
  },
  {
    id: "sql-injection",
    title: "Parameterise every SQL query",
    category: "Security",
    body: "String formatting inside SQL is the #1 cause of injection. Placeholders keep data separate from commands.",
    code: `import sqlite3
db = sqlite3.connect("app.db")

# VULNERABLE: f"SELECT * FROM users WHERE name = '{name}'"
# SAFE:
rows = db.execute("SELECT * FROM users WHERE name = ?", (name,)).fetchall()`,
  },
  {
    id: "subprocess",
    title: "Run shell commands safely",
    category: "Security",
    body: "Pass a list (no shell=True) so user input can never be interpreted as extra commands.",
    code: `import subprocess

# DANGEROUS: subprocess.run(f"ping -c1 {host}", shell=True)
result = subprocess.run(
    ["ping", "-c", "1", host],
    capture_output=True, text=True, timeout=10, check=False,
)
print(result.returncode, result.stdout)`,
  },
  {
    id: "yaml-pickle",
    title: "Never unpickle or yaml.load untrusted data",
    category: "Security",
    body: "pickle can run arbitrary code while loading. Prefer JSON, and use yaml.safe_load for YAML.",
    code: `import json, yaml

data = json.loads(untrusted_text)       # safe
cfg  = yaml.safe_load(open("cfg.yml"))  # safe

# NEVER: pickle.loads(untrusted_bytes)
# NEVER: yaml.load(text)  # without SafeLoader`,
  },
  {
    id: "ruff-bandit",
    title: "A free quality + security gate in 30 seconds",
    category: "Tooling",
    body: "Lint, format, find security bugs and audit dependencies before every commit or in CI.",
    code: `pip install ruff bandit pip-audit
ruff check . --fix && ruff format .
bandit -r src/ -ll             # medium+ severity
pip-audit -r requirements.txt  # known CVEs in deps`,
  },
  {
    id: "schedule",
    title: "Run any script on a schedule",
    category: "Productivity",
    body: "Use cron (Linux/macOS), Task Scheduler (Windows) or the schedule library for in-process jobs.",
    code: `# crontab -e   -> every weekday at 08:30
30 8 * * 1-5 /usr/bin/python3 /home/me/scripts/backup.py >> /tmp/backup.log 2>&1

# in-process alternative
import schedule, time
schedule.every().day.at("08:30").do(backup)
while True:
    schedule.run_pending(); time.sleep(30)`,
  },
];
