#!/usr/bin/env python3
"""Builds the complete process write-up as a .docx for import into Google Docs.

Run:  python3 scripts/build_docx.py
Output:  docs/TravelMate-Vibe-Coding-Process.docx
"""
import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, "docs", "screenshots")
OUT = os.path.join(ROOT, "docs", "TravelMate-Vibe-Coding-Process.docx")

doc = Document()

# Base style
normal = doc.styles["Normal"]
normal.font.name = "Calibri"
normal.font.size = Pt(11)


def caption(text):
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    r = p.add_run(text)
    r.italic = True
    r.font.size = Pt(9)
    r.font.color.rgb = RGBColor(0x64, 0x74, 0x8B)


def image(name, width_in, cap=None):
    path = os.path.join(SHOTS, name)
    if not os.path.exists(path):
        doc.add_paragraph(f"[missing image: {name}]")
        return
    p = doc.add_paragraph()
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(path, width=Inches(width_in))
    if cap:
        caption(cap)
    doc.add_paragraph()


def bullets(items):
    for it in items:
        doc.add_paragraph(it, style="List Bullet")


def numbered(items):
    for it in items:
        doc.add_paragraph(it, style="List Number")


# ---------------------------------------------------------------- Title page
t = doc.add_heading("TravelMate", level=0)
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub = doc.add_paragraph("Vibe Coding Project — Process Write-up")
sub.alignment = WD_ALIGN_PARAGRAPH.CENTER
sub.runs[0].bold = True
meta = doc.add_paragraph(
    "Course: Agentic AI   |   Path B: built an app from scratch via vibe coding\n"
    "Author: Sujeet Kumar   |   Tool used: Claude Code (Claude Opus 4.8)"
)
meta.alignment = WD_ALIGN_PARAGRAPH.CENTER
for r in meta.runs:
    r.font.size = Pt(10)
    r.font.color.rgb = RGBColor(0x64, 0x74, 0x8B)
doc.add_paragraph()

# ---------------------------------------------------------------- 1. Problem
doc.add_heading("1. Problem statement", level=1)
doc.add_paragraph(
    "When I plan a trip to a new city or country, the information I need is scattered "
    "across many tabs and apps — one site for the weather, another for landmarks, a blog "
    "for packing tips, a forum for safety advice, and a separate search for local emergency "
    "numbers. It is slow, easy to miss something important, and stressful."
)
doc.add_paragraph(
    "TravelMate solves this by putting everything I need to know before I go into a single "
    "screen. I type a city, pick my travel dates, and instantly get:"
)
numbered([
    "Weather during my travel period",
    "Places / landmarks worth visiting",
    "What to pack",
    "Areas & things to avoid",
    "Emergency contacts for that country",
    "Good-to-know tips (etiquette, money, transit)",
])

# ---------------------------------------------------------------- 2. What built
doc.add_heading("2. What I built", level=1)
doc.add_paragraph(
    "A responsive web app (runs in any modern browser — Chrome, Safari, Firefox, Edge). "
    "The UI uses a photo hero banner + tabbed navigation layout. A °C / °F toggle on the "
    "Weather tab switches temperature units everywhere (remembered between visits). "
    "Tech stack: React + TypeScript + Vite + Tailwind CSS."
)
doc.add_paragraph("Data sources (all free, mostly key-less):")
tbl = doc.add_table(rows=1, cols=3)
tbl.style = "Light Grid Accent 1"
hdr = tbl.rows[0].cells
hdr[0].text, hdr[1].text, hdr[2].text = "Section", "Source", "API key?"
for sec, src, key in [
    ("City search / autocomplete", "Open-Meteo Geocoding API", "none"),
    ("Weather (forecast + seasonal)", "Open-Meteo Forecast & Archive", "none"),
    ("City hero photo", "Wikipedia REST summary API", "none"),
    ("Emergency contacts", "Bundled dataset (40+ countries)", "none"),
    ("Places / Pack / Avoid / Tips", "Curated demo data (Claude-ready)", "none in v1"),
]:
    row = tbl.add_row().cells
    row[0].text, row[1].text, row[2].text = sec, src, key
doc.add_paragraph()
doc.add_paragraph(
    "v1 is completely key-less. The four content tabs ship with curated data for demo cities "
    "(Tokyo, Paris, New York, London, Rome) and show an 'AI coming soon' placeholder for other "
    "cities. A single function is the swap-point to add a Claude API call later — generating "
    "those sections for any city with no UI changes."
)

# ---------------------------------------------------------------- 3. Steps
doc.add_heading("3. Step-by-step vibe-coding process", level=1)

doc.add_heading("Step 1 — Brainstorm & clarify (before any code)", level=2)
doc.add_paragraph(
    "I described the idea and explicitly asked the AI not to code yet, but to brainstorm and "
    "clarify the spec first. We worked through who the user is, the core flow (city → dates → "
    "briefing), where each piece of data comes from, the ~16-day weather forecast limit (needing "
    "a seasonal fallback), and framing 'areas to avoid' neutrally."
)

doc.add_heading("Step 2 — Explore wireframes and pick a direction", level=2)
doc.add_paragraph(
    "The AI generated three wireframe options as a visual page: A — Card dashboard, B — Tabbed "
    "view, C — Hero banner + accordion. I chose a mix: the photo hero banner from C on top of "
    "the tabbed navigation from B. The AI rendered the merged design to confirm before coding."
)
image("step-wireframes.png", 5.2, "The wireframe exploration page: chosen design + the three original options.")

doc.add_heading("Step 3 — Lock the spec", level=2)
doc.add_paragraph(
    "Guided multiple-choice questions settled the decisions: Hybrid data approach, Web app, "
    "avoid API keys for v1 (curated data now, Claude later), and a city photo via a key-less "
    "source. We discussed why a weather API beats raw web search (structured vs. fragile HTML) "
    "and why the deployed app needs its own Claude key (it can't borrow the chat session)."
)

doc.add_heading("Step 4 — Fix the environment & scaffold", level=2)
doc.add_paragraph(
    "Resolved a Node/PATH shell mismatch, then scaffolded a Vite + React + TypeScript app and "
    "added Tailwind CSS, verifying the dev server served the page in the browser."
)

doc.add_heading("Step 5 — Build the data layer, then the UI", level=2)
doc.add_paragraph(
    "Wrote single-responsibility modules (geocoding, weather with seasonal fallback, Wikipedia "
    "photo, emergency dataset, curated content), then the UI: debounced search/autocomplete, "
    "trip planner, hero banner, tab bar, and one component per tab."
)

doc.add_heading("Step 6 — Verify in the browser & iterate", level=2)
doc.add_paragraph(
    "Type-checked and built (both clean), then drove the real app with a headless browser to "
    "capture screenshots. Follow-up iterations made both screens fully responsive, softened the "
    "color palette, and added the °C / °F temperature toggle."
)

# ---------------------------------------------------------------- 4. Conversation
doc.add_page_break()
doc.add_heading("4. The vibe-coding conversation", level=1)
doc.add_paragraph(
    "A recreation of the Claude Code chat session that produced the app, formatted for this "
    "document. The decisions, questions and order are exactly as they happened."
)
for i in range(1, 6):
    image(f"conversation-{i:02d}.png", 5.6)

# ---------------------------------------------------------------- 5. App screenshots
doc.add_page_break()
doc.add_heading("5. Screenshots of the working app", level=1)
doc.add_paragraph(
    "The app is fully responsive — it fills a desktop browser and adapts to a single-column "
    "mobile layout. Desktop captures are at 1440px wide."
)

shots = [
    ("desktop-planner.png", 6.0, "Start screen — responsive split layout (branding + form)."),
    ("desktop-autocomplete.png", 6.0, "City autocomplete via Open-Meteo geocoding."),
    ("desktop-weather.png", 6.0, "Weather tab — live forecast, hero photo, °C/°F toggle (Celsius)."),
    ("desktop-weather-fahrenheit.png", 6.0, "Same view toggled to Fahrenheit."),
    ("desktop-places.png", 6.0, "Places to visit — curated demo data (two columns on desktop)."),
    ("desktop-pack.png", 6.0, "What to pack."),
    ("desktop-avoid.png", 6.0, "Areas & things to avoid."),
    ("desktop-emergency.png", 6.0, "Emergency contacts — correct numbers per country."),
    ("desktop-tips.png", 6.0, "Good to know."),
    ("desktop-placeholder.png", 6.0, "Key-less fallback: a non-demo city still gets weather/photo; AI sections show a placeholder."),
]
for name, w, cap in shots:
    image(name, w, cap)

doc.add_heading("Responsive mobile layout", level=2)
mob = doc.add_table(rows=1, cols=2)
for idx, name in enumerate(["mobile-planner.png", "mobile-weather.png"]):
    path = os.path.join(SHOTS, name)
    cell = mob.rows[0].cells[idx]
    p = cell.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    if os.path.exists(path):
        p.add_run().add_picture(path, width=Inches(2.4))
caption("Same app on a phone-width screen: single column, icon-only tabs.")

# ---------------------------------------------------------------- 6. Run + future
doc.add_page_break()
doc.add_heading("6. How to run it", level=1)
doc.add_paragraph("npm install").runs[0].font.name = "Consolas"
doc.add_paragraph("npm run dev   (open the printed http://localhost:5173)").runs[0].font.name = "Consolas"

doc.add_heading("7. Reflections", level=1)
bullets([
    "Spec before code pays off — brainstorming and wireframes first meant almost no rework.",
    "Visual wireframes beat descriptions — seeing the three layouts made the 'mix B + C' idea obvious.",
    "Constraints shaped a better architecture — 'no API keys for v1' pushed toward genuinely free services and a clean swap-point for Claude.",
    "The AI handled the fiddly parts (PATH fix, weather codes, emergency dataset, screenshot automation) so I could focus on the product.",
])

doc.add_heading("8. Future enhancements", level=1)
bullets([
    "Add an Anthropic (Claude) API key to generate Places/Pack/Avoid/Tips for any city, via a serverless proxy.",
    "Trip personalization (solo / family / business / backpacking).",
    "Saved trips and history.",
    "Offline mode for emergency info while travelling.",
])

doc.save(OUT)
print("Saved:", OUT)
