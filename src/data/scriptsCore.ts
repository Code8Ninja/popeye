import type { PyScript } from "./types";

export const coreScripts: PyScript[] = [
  {
    id: "file-organizer",
    title: "Smart Downloads Organizer",
    category: "files",
    difficulty: "Beginner",
    description:
      "Sorts a messy folder into Images, Documents, Videos, Archives and more, based on file extension. Safe by default with a dry-run mode.",
    tags: ["cleanup", "pathlib", "daily"],
    deps: [],
    usage: "python organizer.py ~/Downloads --dry-run",
    code: String.raw`#!/usr/bin/env python3
"""Organize a folder into sub-folders by file type."""
import argparse
import shutil
from pathlib import Path

CATEGORIES = {
    "Images": {".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg", ".heic"},
    "Documents": {".pdf", ".docx", ".doc", ".txt", ".md", ".xlsx", ".pptx", ".csv"},
    "Videos": {".mp4", ".mkv", ".mov", ".avi", ".webm"},
    "Audio": {".mp3", ".wav", ".flac", ".m4a", ".ogg"},
    "Archives": {".zip", ".tar", ".gz", ".rar", ".7z"},
    "Code": {".py", ".js", ".ts", ".html", ".css", ".json", ".sh"},
    "Installers": {".exe", ".msi", ".dmg", ".deb", ".pkg"},
}

def category_for(path: Path) -> str:
    ext = path.suffix.lower()
    for name, exts in CATEGORIES.items():
        if ext in exts:
            return name
    return "Other"

def organize(folder: Path, dry_run: bool) -> None:
    for item in folder.iterdir():
        if not item.is_file() or item.name.startswith("."):
            continue
        dest_dir = folder / category_for(item)
        dest = dest_dir / item.name
        counter = 1
        while dest.exists():  # never overwrite
            dest = dest_dir / f"{item.stem}_{counter}{item.suffix}"
            counter += 1
        print(f"{'[dry-run] ' if dry_run else ''}{item.name} -> {dest_dir.name}/")
        if not dry_run:
            dest_dir.mkdir(exist_ok=True)
            shutil.move(str(item), dest)

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder", type=Path)
    p.add_argument("--dry-run", action="store_true")
    args = p.parse_args()
    organize(args.folder.expanduser(), args.dry_run)
`,
  },
  {
    id: "duplicate-finder",
    title: "Duplicate File Finder",
    category: "files",
    difficulty: "Intermediate",
    description:
      "Finds identical files by content (not name) using a fast size-then-hash strategy, and reports how much space you can reclaim.",
    tags: ["hashing", "disk space", "cleanup"],
    deps: [],
    usage: "python dupes.py ~/Pictures",
    code: String.raw`#!/usr/bin/env python3
"""Find duplicate files by content using size + SHA-256."""
import hashlib
import sys
from collections import defaultdict
from pathlib import Path

def sha256(path: Path, chunk: int = 1 << 20) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        while block := f.read(chunk):
            h.update(block)
    return h.hexdigest()

def find_duplicates(root: Path) -> list[list[Path]]:
    by_size = defaultdict(list)
    for p in root.rglob("*"):
        if p.is_file() and not p.is_symlink():
            by_size[p.stat().st_size].append(p)

    by_hash = defaultdict(list)
    for size, paths in by_size.items():
        if len(paths) > 1 and size > 0:      # only hash files that could match
            for p in paths:
                by_hash[sha256(p)].append(p)
    return [g for g in by_hash.values() if len(g) > 1]

if __name__ == "__main__":
    root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser()
    groups = find_duplicates(root)
    wasted = 0
    for group in groups:
        size = group[0].stat().st_size
        wasted += size * (len(group) - 1)
        print(f"\n{len(group)} copies ({size / 1024:.1f} KB each):")
        for p in group:
            print("  ", p)
    print(f"\nReclaimable space: {wasted / 1024 / 1024:.2f} MB")
`,
  },
  {
    id: "bulk-rename",
    title: "Bulk Renamer (Regex + Date)",
    category: "files",
    difficulty: "Beginner",
    description:
      "Rename hundreds of files at once: regex find/replace, add a date prefix from modified time, or number them sequentially.",
    tags: ["rename", "regex", "photos"],
    deps: [],
    usage: 'python rename.py ./photos --pattern "IMG_" --replace "Trip_" --date',
    code: String.raw`#!/usr/bin/env python3
"""Bulk rename files with regex, optional date prefix and numbering."""
import argparse
import re
from datetime import datetime
from pathlib import Path

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("folder", type=Path)
    ap.add_argument("--pattern", default="", help="regex to find")
    ap.add_argument("--replace", default="", help="replacement text")
    ap.add_argument("--date", action="store_true", help="prefix YYYY-MM-DD")
    ap.add_argument("--number", action="store_true", help="append _001, _002 ...")
    ap.add_argument("--apply", action="store_true", help="actually rename")
    a = ap.parse_args()

    files = sorted(p for p in a.folder.iterdir() if p.is_file())
    for i, f in enumerate(files, 1):
        stem = re.sub(a.pattern, a.replace, f.stem) if a.pattern else f.stem
        if a.date:
            stem = datetime.fromtimestamp(f.stat().st_mtime).strftime("%Y-%m-%d_") + stem
        if a.number:
            stem += f"_{i:03d}"
        new = f.with_name(stem + f.suffix)
        if new != f:
            print(f"{f.name}  ->  {new.name}")
            if a.apply and not new.exists():
                f.rename(new)
    if not a.apply:
        print("\n(preview only - add --apply to rename)")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "smart-backup",
    title: "Timestamped Folder Backup",
    category: "files",
    difficulty: "Beginner",
    description:
      "Zips any folder into a timestamped archive, skips junk like node_modules and __pycache__, and keeps only the N most recent backups.",
    tags: ["backup", "zip", "cron"],
    deps: [],
    usage: "python backup.py ~/Projects ~/Backups --keep 5",
    code: String.raw`#!/usr/bin/env python3
"""Create a zip backup of a folder and prune old backups."""
import argparse
import zipfile
from datetime import datetime
from pathlib import Path

SKIP = {"node_modules", "__pycache__", ".git", ".venv", "venv", ".DS_Store"}

def backup(src: Path, dest: Path, keep: int) -> Path:
    dest.mkdir(parents=True, exist_ok=True)
    stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
    archive = dest / f"{src.name}-{stamp}.zip"
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED) as zf:
        for p in src.rglob("*"):
            if p.is_file() and not (set(p.parts) & SKIP):
                zf.write(p, p.relative_to(src))
    # prune
    old = sorted(dest.glob(f"{src.name}-*.zip"))[:-keep]
    for f in old:
        f.unlink()
        print("Removed old backup:", f.name)
    return archive

if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("source", type=Path)
    ap.add_argument("destination", type=Path)
    ap.add_argument("--keep", type=int, default=5)
    a = ap.parse_args()
    out = backup(a.source.expanduser(), a.destination.expanduser(), a.keep)
    print(f"Backup created: {out} ({out.stat().st_size / 1e6:.1f} MB)")
`,
  },
  {
    id: "old-file-cleaner",
    title: "Old Files Cleaner",
    category: "files",
    difficulty: "Beginner",
    description:
      "Deletes (or moves to a trash folder) files older than N days from folders like Downloads or Temp. Great as a weekly scheduled task.",
    tags: ["cleanup", "schedule", "disk space"],
    deps: [],
    usage: "python clean_old.py ~/Downloads --days 30 --trash",
    code: String.raw`#!/usr/bin/env python3
"""Remove or archive files older than N days."""
import argparse
import shutil
import time
from pathlib import Path

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("folder", type=Path)
    ap.add_argument("--days", type=int, default=30)
    ap.add_argument("--trash", action="store_true", help="move instead of delete")
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()

    cutoff = time.time() - a.days * 86400
    trash = a.folder / "_old_trash"
    freed = 0
    for f in a.folder.expanduser().rglob("*"):
        if f.is_file() and trash not in f.parents and f.stat().st_mtime < cutoff:
            freed += f.stat().st_size
            print("OLD:", f)
            if a.apply:
                if a.trash:
                    trash.mkdir(exist_ok=True)
                    shutil.move(str(f), trash / f.name)
                else:
                    f.unlink()
    print(f"\n{freed / 1e6:.1f} MB {'freed' if a.apply else 'could be freed (use --apply)'}")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "disk-usage",
    title: "Disk Space Hunter",
    category: "system",
    difficulty: "Beginner",
    description:
      "Lists the biggest files and folders in a directory tree so you can see exactly what is eating your storage.",
    tags: ["disk", "storage", "report"],
    deps: [],
    usage: "python bigfiles.py / --top 20",
    code: String.raw`#!/usr/bin/env python3
"""Show the largest files and top-level folders."""
import argparse
import heapq
import os
from pathlib import Path

def human(n: float) -> str:
    for unit in ("B", "KB", "MB", "GB", "TB"):
        if n < 1024:
            return f"{n:6.1f} {unit}"
        n /= 1024
    return f"{n:.1f} PB"

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("root", type=Path, nargs="?", default=Path.home())
    ap.add_argument("--top", type=int, default=15)
    a = ap.parse_args()

    heap, folder_sizes = [], {}
    for dirpath, _, files in os.walk(a.root):
        top = Path(dirpath).relative_to(a.root).parts[:1]
        for name in files:
            p = Path(dirpath) / name
            try:
                size = p.stat().st_size
            except OSError:
                continue
            heapq.heappush(heap, (size, str(p)))
            if len(heap) > a.top:
                heapq.heappop(heap)
            if top:
                folder_sizes[top[0]] = folder_sizes.get(top[0], 0) + size

    print("== Largest files ==")
    for size, path in sorted(heap, reverse=True):
        print(human(size), path)
    print("\n== Largest folders ==")
    for name, size in sorted(folder_sizes.items(), key=lambda x: -x[1])[: a.top]:
        print(human(size), name)

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "system-monitor",
    title: "Live System Monitor",
    category: "system",
    difficulty: "Beginner",
    description:
      "A tiny terminal dashboard showing CPU, RAM, disk, battery, network throughput and the top memory-hungry processes.",
    tags: ["psutil", "monitor", "terminal"],
    deps: ["psutil"],
    usage: "python monitor.py",
    code: String.raw`#!/usr/bin/env python3
"""Minimal live system dashboard (Ctrl+C to quit)."""
import os
import time
import psutil

def bar(pct: float, width: int = 28) -> str:
    filled = int(width * pct / 100)
    return "[" + "#" * filled + "-" * (width - filled) + f"] {pct:5.1f}%"

def main() -> None:
    last = psutil.net_io_counters()
    while True:
        cpu = psutil.cpu_percent(interval=1)
        mem = psutil.virtual_memory()
        disk = psutil.disk_usage("/")
        net = psutil.net_io_counters()
        down = (net.bytes_recv - last.bytes_recv) / 1024
        up = (net.bytes_sent - last.bytes_sent) / 1024
        last = net

        os.system("cls" if os.name == "nt" else "clear")
        print("=== SYSTEM MONITOR ===")
        print("CPU   ", bar(cpu))
        print("RAM   ", bar(mem.percent), f"({mem.used / 1e9:.1f}/{mem.total / 1e9:.1f} GB)")
        print("DISK  ", bar(disk.percent))
        if (batt := psutil.sensors_battery()):
            print("BATT  ", bar(batt.percent), "(charging)" if batt.power_plugged else "")
        print(f"NET   down {down:7.1f} KB/s   up {up:7.1f} KB/s\n")

        procs = sorted(psutil.process_iter(["name", "memory_percent"]),
                       key=lambda p: p.info["memory_percent"] or 0, reverse=True)[:5]
        print("Top memory processes:")
        for p in procs:
            print(f"  {p.info['name'][:24]:24} {p.info['memory_percent']:.1f}%")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
`,
  },
  {
    id: "internet-speed",
    title: "Internet Speed Logger",
    category: "system",
    difficulty: "Beginner",
    description:
      "Runs a speed test on a schedule and appends results to a CSV so you can prove to your ISP when the connection is slow.",
    tags: ["network", "csv", "logging"],
    deps: ["speedtest-cli"],
    usage: "python speedlog.py   # run via cron every hour",
    code: String.raw`#!/usr/bin/env python3
"""Log internet speed to speed_log.csv."""
import csv
from datetime import datetime
from pathlib import Path

import speedtest

LOG = Path("speed_log.csv")

def main() -> None:
    st = speedtest.Speedtest()
    st.get_best_server()
    down = st.download() / 1e6
    up = st.upload() / 1e6
    ping = st.results.ping

    new_file = not LOG.exists()
    with LOG.open("a", newline="") as f:
        w = csv.writer(f)
        if new_file:
            w.writerow(["timestamp", "download_mbps", "upload_mbps", "ping_ms"])
        w.writerow([datetime.now().isoformat(timespec="seconds"),
                    f"{down:.2f}", f"{up:.2f}", f"{ping:.0f}"])
    print(f"Down {down:.1f} Mbps | Up {up:.1f} Mbps | Ping {ping:.0f} ms")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "git-bulk-update",
    title: "Git Multi-Repo Updater",
    category: "automation",
    difficulty: "Intermediate",
    description:
      "Walks a directory of projects and runs git pull on every repository, printing a clean status table. Perfect for Monday mornings.",
    tags: ["git", "devops", "subprocess"],
    deps: [],
    usage: "python gitall.py ~/code",
    code: String.raw`#!/usr/bin/env python3
"""git pull --ff-only for every repo directly under a folder."""
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

def pull(repo: Path) -> tuple[str, str]:
    try:
        r = subprocess.run(["git", "-C", str(repo), "pull", "--ff-only"],
                           capture_output=True, text=True, timeout=60)
        msg = (r.stdout or r.stderr).strip().splitlines()
        return repo.name, ("OK  " if r.returncode == 0 else "FAIL") + " " + (msg[-1] if msg else "")
    except subprocess.TimeoutExpired:
        return repo.name, "FAIL timeout"

if __name__ == "__main__":
    root = Path(sys.argv[1] if len(sys.argv) > 1 else ".").expanduser()
    repos = [p for p in root.iterdir() if (p / ".git").is_dir()]
    with ThreadPoolExecutor(max_workers=8) as pool:
        for name, status in pool.map(pull, repos):
            print(f"{name:32} {status}")
`,
  },
  {
    id: "project-cleaner",
    title: "Dev Junk Cleaner",
    category: "automation",
    difficulty: "Beginner",
    description:
      "Recursively removes node_modules, __pycache__, .pytest_cache, build and dist folders to reclaim gigabytes from old projects.",
    tags: ["cleanup", "dev", "disk space"],
    deps: [],
    usage: "python devclean.py ~/code --apply",
    code: String.raw`#!/usr/bin/env python3
"""Delete heavy, re-creatable dev folders."""
import argparse
import shutil
from pathlib import Path

TARGETS = {"node_modules", "__pycache__", ".pytest_cache", ".mypy_cache",
           ".ruff_cache", "dist", "build", ".next", ".turbo", ".gradle"}

def dir_size(p: Path) -> int:
    return sum(f.stat().st_size for f in p.rglob("*") if f.is_file())

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("root", type=Path)
    ap.add_argument("--apply", action="store_true")
    a = ap.parse_args()

    total = 0
    stack = [a.root.expanduser()]
    while stack:
        cur = stack.pop()
        for child in cur.iterdir():
            if not child.is_dir() or child.is_symlink():
                continue
            if child.name in TARGETS:
                size = dir_size(child)
                total += size
                print(f"{size / 1e6:8.1f} MB  {child}")
                if a.apply:
                    shutil.rmtree(child, ignore_errors=True)
            elif child.name != ".git":
                stack.append(child)
    print(f"\nTotal: {total / 1e9:.2f} GB", "removed" if a.apply else "(dry run, use --apply)")

if __name__ == "__main__":
    main()
`,
  },
  {
    id: "send-email",
    title: "Email Sender with Attachments",
    category: "automation",
    difficulty: "Intermediate",
    description:
      "Send plain or HTML emails with attachments through any SMTP server (Gmail app-passwords work). Credentials are read from environment variables.",
    tags: ["smtp", "email", "reports"],
    deps: [],
    usage: 'SMTP_USER=me@gmail.com SMTP_PASS=xxxx python mail.py you@x.com "Report" report.pdf',
    code: String.raw`#!/usr/bin/env python3
"""Send an email with optional attachments via SMTP over SSL."""
import mimetypes
import os
import smtplib
import sys
from email.message import EmailMessage
from pathlib import Path

HOST = os.getenv("SMTP_HOST", "smtp.gmail.com")
PORT = int(os.getenv("SMTP_PORT", "465"))

def send(to: str, subject: str, body: str, attachments: list[str]) -> None:
    user, password = os.environ["SMTP_USER"], os.environ["SMTP_PASS"]
    msg = EmailMessage()
    msg["From"], msg["To"], msg["Subject"] = user, to, subject
    msg.set_content(body)
    for path in map(Path, attachments):
        mime, _ = mimetypes.guess_type(path.name)
        main, sub = (mime or "application/octet-stream").split("/")
        msg.add_attachment(path.read_bytes(), maintype=main, subtype=sub, filename=path.name)
    with smtplib.SMTP_SSL(HOST, PORT) as server:
        server.login(user, password)
        server.send_message(msg)
    print("Sent to", to)

if __name__ == "__main__":
    if len(sys.argv) < 3:
        sys.exit("usage: mail.py TO SUBJECT [files...]")
    send(sys.argv[1], sys.argv[2], "Sent automatically with Python.", sys.argv[3:])
`,
  },
  {
    id: "md-toc",
    title: "Markdown TOC Generator",
    category: "automation",
    difficulty: "Beginner",
    description:
      "Reads a Markdown file and injects a GitHub-compatible table of contents between marker comments.",
    tags: ["markdown", "docs", "regex"],
    deps: [],
    usage: "python toc.py README.md",
    code: String.raw`#!/usr/bin/env python3
"""Insert a table of contents between <!-- toc --> and <!-- /toc -->."""
import re
import sys
from pathlib import Path

def slug(title: str) -> str:
    s = re.sub(r"[^\w\s-]", "", title.lower()).strip()
    return re.sub(r"\s", "-", s)

def build_toc(text: str) -> str:
    lines, in_code = [], False
    for line in text.splitlines():
        if line.startswith("` + "```" + String.raw`"):
            in_code = not in_code
        m = re.match(r"^(#{2,4})\s+(.*)", line)
        if m and not in_code:
            level, title = len(m.group(1)) - 2, m.group(2).strip()
            lines.append(f"{'  ' * level}- [{title}](#{slug(title)})")
    return "\n".join(lines)

if __name__ == "__main__":
    path = Path(sys.argv[1])
    text = path.read_text(encoding="utf-8")
    toc = build_toc(text)
    new = re.sub(r"(<!-- toc -->).*?(<!-- /toc -->)",
                 lambda m: f"{m.group(1)}\n{toc}\n{m.group(2)}", text, flags=re.S)
    path.write_text(new, encoding="utf-8")
    print("TOC updated.")
`,
  },
  {
    id: "pip-outdated",
    title: "Requirements Freshness Check",
    category: "automation",
    difficulty: "Intermediate",
    description:
      "Compares every pinned package in requirements.txt with the latest version on PyPI and highlights what is outdated.",
    tags: ["pypi", "dependencies", "maintenance"],
    deps: ["requests"],
    usage: "python fresh.py requirements.txt",
    code: String.raw`#!/usr/bin/env python3
"""Report outdated pinned packages in a requirements file."""
import re
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import requests

def latest(name: str) -> str:
    r = requests.get(f"https://pypi.org/pypi/{name}/json", timeout=10)
    return r.json()["info"]["version"] if r.ok else "?"

def parse(path: Path):
    for line in path.read_text().splitlines():
        m = re.match(r"^([A-Za-z0-9_.-]+)==([\w.]+)", line.strip())
        if m:
            yield m.group(1), m.group(2)

if __name__ == "__main__":
    pkgs = list(parse(Path(sys.argv[1] if len(sys.argv) > 1 else "requirements.txt")))
    with ThreadPoolExecutor(8) as pool:
        newest = list(pool.map(lambda p: latest(p[0]), pkgs))
    for (name, cur), new in zip(pkgs, newest):
        flag = "UPDATE" if new not in (cur, "?") else "ok"
        print(f"{name:28} {cur:12} -> {new:12} {flag}")
`,
  },
];
