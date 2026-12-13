#!/usr/bin/env python3
"""Render the V5.1.1 academic views locally; requires PlantUML and Thai font."""
from pathlib import Path
import re
import struct
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "V5_1_1_Academic_UML.puml"
OUT = ROOT / "rendered"
OUT.mkdir(exist_ok=True)
source = SOURCE.read_text(encoding="utf-8")
blocks = re.findall(r"^@startuml ([A-Za-z0-9-]+)\n(.*?)^@enduml\s*$", source, re.M | re.S)
names = [name for name, _ in blocks]
assert len(names) == len(set(names)) == 18, names
# Check all names and render individually so missing diagrams cannot pass unnoticed.
for name, body in blocks:
    puml = OUT / (name + ".puml")
    puml.write_text("@startuml\n" + body + "@enduml\n", encoding="utf-8")
    print(f"Checking {name}", flush=True)
    check = subprocess.run(["plantuml", "-charset", "UTF-8", "-checkonly", str(puml)])
    if check.returncode:
        print("PlantUML syntax diagnostic:", flush=True)
        subprocess.run(["plantuml", "-charset", "UTF-8", "-syntax"], input=puml.read_bytes())
        subprocess.run(["plantuml", "-charset", "UTF-8", "-stdrpt:1", "-tsvg", str(puml)])
        raise RuntimeError(f"Syntax check failed for {name}")
    for fmt in ("svg", "png"):
        subprocess.run(["plantuml", "-charset", "UTF-8", "-t" + fmt, str(puml)], check=True)
    svg = OUT / (name + ".svg")
    png = OUT / (name + ".png")
    root = ET.parse(svg).getroot()
    assert root.tag.endswith("svg") and svg.stat().st_size > 500, name
    assert "Syntax Error" not in "".join(root.itertext()), name
    data = png.read_bytes()
    assert data[:8] == b"\x89PNG\r\n\x1a\n", name
    w, h = struct.unpack(">II", data[16:24])
    assert w > 0 and h > 0, name
    print(f"{name}: {w} x {h}; SVG and PNG generated", flush=True)
print(f"Rendered {len(names)} diagrams; visual review still required.")
