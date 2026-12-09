---
title: "Automated system for electrochemical testing"
summary: "Python coordinates an Arduino Uno, a Metrohm Dosimat 665, and an Ivium Vertex.One potentiostat over USB serial and the Ivium remdriver DLL for automated fill-and-scan cycles."
tags: [Python, Arduino, Electrochemistry, Automation]
image: /images/projects/automated-electrochemical-testing/cover.jpg
imageAlt: "Benchtop setup showing a Metrohm 665 Dosimat wired via an Arduino Uno to a laptop running IviumSoft alongside an electrochemical cell and an Ivium Vertex.One potentiostat."
projectUrl: https://hackaday.io/project/207406-automated-system-for-electrochemical-testing
projectUrlLabel: "View on Hackaday.io"
featured: true
draft: false
---

## The problem

Many electrochemical experiments—such as corrosion studies, sensor calibration, electrolyte testing, electrocatalysis, titration additions, and water-splitting—require dispensing a fixed volume of solution, running a potentiostat measurement, and repeating across many cycles. Running those steps manually is slow, makes timing between doses inconsistent, and blocks unattended overnight or long-duration testing.

Our potentiostat, an **Ivium Vertex.One**, also lacks digital I/O pins, so it cannot be hard-wired directly to a **Metrohm Dosimat 665** or microcontroller for `START`/`DONE` hardware handshakes.

## How it works

Python acts as the central controller across two independent communication paths:

`IviumSoft <-> PC (remdriver DLL) <-> Python <-> USB serial <-> Arduino Uno <-> Optocoupler interface <-> Dosimat 665`

1. Python instructs the Arduino Uno over USB serial to pulse `FILL` on the Dosimat 665 (using the dose volume preset on the instrument).
2. The Arduino triggers the Dosimat through an optocoupler-isolated interface board and monitors the `BUSY` line until filling finishes.
3. Once dosing is complete, Python starts the configured IviumSoft method/scan via the Ivium `remdriver` DLL and waits until the potentiostat returns to idle.
4. The fill-and-scan loop repeats until a cycle limit is reached or the Dosimat runs out of solution.

## Hardware & software

- **Potentiostat & control:** Ivium Vertex.One driven through IviumSoft and the `remdriver` DLL (`ivium_status.py`).
- **Dosing instrument:** Metrohm 665 Dosimat for calibrated solution additions.
- **Microcontroller & isolation:** Arduino Uno (`dosimat_ivium.ino`, `dosimat_fill_busy_test.ino`) connected via an optocoupler-isolated connector board.
- **Project status:** Ongoing build; firmware, Python script, and build instructions are published on [Hackaday.io](https://hackaday.io/project/207406-automated-system-for-electrochemical-testing).
