# Figure Prompt Library

Copy a prompt, fill the `[brackets]`, paste into ChatGPT or Claude (attach your data file when asked). Every prompt shares the same **style block**. Keep it in your first message of any figure chat.

## Style block (paste once per chat)

```text
FIGURE RULES (apply to everything you make)
- Final width 89 mm (single column) or 183 mm (double column); max height 170 mm. Design at final size.
- Sans-serif Arial/Helvetica. Text 5 to 7 pt. Panel labels 8 pt bold lowercase (a, b, c), top-left.
- Colour-blind-safe palette only: #0072B2 blue, #E69F00 orange, #009E73 green, #D55E00 vermilion, #CC79A7 purple, #56B4E9 sky, #000000 black. No red/green pairs. No rainbow colour maps (use viridis or cividis).
- Never use colour alone: also vary marker shape or line style.
- Axes labelled with units in brackets, e.g. Time (s). No gridlines, no 3D, no shadows, no patterned fills. Lines 0.25 to 1 pt.
- Export vector PDF with embedded, editable fonts (pdf.fonttype 42). Raster only for photographs, at 300 dpi or more.
- Same colour = same meaning across all figures in this paper.
- Never invent data. Use only the numbers in the file I attach. If something is missing, ask.
```

---

## A. Plan

### 1. Figure plan for the whole paper
```text
Here is my paper abstract and results list: [paste]. Propose a figure plan.
For each figure give: number | one-sentence claim | figure type | data source file | panels | size (89 or 183 mm) | why a reader needs it.
Keep the main text to at most [5] figures; move the rest to supplementary. Flag any figure that is really a table.
```

### 2. Choose the figure type
```text
My claim is: [one sentence]. My data: [columns, number of methods, number of runs/seeds, metric].
Recommend the best figure type and two alternatives. For each: what it shows, what it hides, and when a reviewer would prefer a table instead.
```

## B. Data plots (Python)

### 3. Results plot from a file
```text
Use the FIGURE RULES. Write one runnable Python script (matplotlib, optional seaborn).
Input: [results.csv], columns [list]. Claim: [what it must show].
Figure: [grouped bars / line with 95% CI / scatter]. Size: [89 mm x 60 mm]. Series order: [A, B, C]. Highlight: [our method] in #0072B2, others in neutral greys.
Error bars: [std over N seeds / 95% CI]. State which one in the caption.
Save to [fig2_results.pdf]. Print the exact numbers plotted so I can check them against the file.
```

### 4. Ablation study
```text
Using the FIGURE RULES, plot the ablation in [ablation.csv] as horizontal bars sorted by effect size. Full model at top in #0072B2, removed-component variants in grey, with the drop in [metric] written at the end of each bar. Include error bars from [N] runs. Script + caption.
```

### 5. Training curves with confidence band
```text
Using the FIGURE RULES, plot [metric] against [epoch/step] for [methods] from [logs.csv]. Mean line with a 95% band over [N] seeds, log-scale x axis if the range exceeds 2 decades. Direct labels at the line ends instead of a legend where space allows. Script + caption.
```

### 6. Confusion matrix / heatmap
```text
Using the FIGURE RULES, draw a [confusion matrix / correlation heatmap] from [file]. Use a single-hue sequential colour map (cividis or viridis), annotate cells with values (6 pt), label classes on both axes, add a colour bar with units. Normalise by [row/none] and say so in the caption.
```

### 7. Multi-panel figure
```text
Using the FIGURE RULES, build one 183 mm wide figure with panels a to [d] in a [2 x 2] grid from these files: [list]. Align axes and shared scales, put panel labels at top-left (8 pt bold lowercase), keep the same colour for the same method in every panel. Return the script and the caption with one sentence per panel.
```

## C. Diagrams and illustrations

### 8. Architecture / method diagram (text first, then drawing)
```text
I will draw a method figure. First write the plan, not the picture:
1. The 3 to 7 blocks in order of data flow, each with a short label (max 3 words) and what goes in and out.
2. Layout: flow left to right, start top-left, no crossing arrows.
3. One arrow style per meaning, and a small key.
4. What to leave out to keep it simple.
Method description: [paste]. Then output the diagram as [draw.io XML / TikZ code / Mermaid]. Use only blocks that exist in my description.
```

### 9. Figma / draw.io build instructions
```text
Turn this diagram plan into step-by-step build instructions for [Figma / draw.io]: frame size in mm, grid, font and size, exact hex colours, block sizes, arrow style, layer names, and the export settings (vector PDF, fonts embedded). Plan: [paste]
```

### 10. AI image prompt for a conceptual illustration
```text
Write an image-generation prompt for a clean, flat scientific illustration of [concept]. Style: white background, flat vector look, thin dark outlines, palette [#0072B2, #E69F00, #D55E00, grey], no text inside the image, no logos, no photographs, wide 3:2 layout. I will add all labels myself in a vector editor.
```
Use the result as a background or concept only. Never for data or for any image that might be read as a measurement.

### 11. Graphical abstract
```text
Plan a graphical abstract (single image, 1200 x 675 px). Left: the problem in one icon and 5 words. Middle: our method in 3 steps. Right: the key result as one number or one small plot from [file]. List the exact text for each element, the layout in a grid, and the palette. Max 30 words in total.
```

## D. Check and finish

### 12. Figure critique
```text
Act as a strict journal figure editor. Review the attached figure against the FIGURE RULES. Give a table: issue | where | why it matters | exact fix. Check: text size at final width, colour-blind safety, red/green, units, legend, panel labels, clutter, whether the claim "[claim]" is visible in 5 seconds, error bars defined, data-ink ratio. Then give a verdict: ready / needs minor fixes / redo.
```

### 13. Caption writer
```text
Write the figure caption. Format: a bold title sentence (what it shows, not "Results"), then one sentence per panel, then definitions of every abbreviation, error bars, n, and statistical test. Facts come only from this text: [paste]. Do not add claims. Max [120] words.
```

### 14. Fit to a journal
```text
Adapt this figure script to [journal name] requirements: width, font, size limits, file type, dpi and colour mode. List each change you made and anything in the journal rules I should confirm on its author page.
```

### 15. Accessibility check
```text
Check this figure for colour-blind readers (deuteranopia, protanopia, tritanopia) and greyscale printing. List series that become hard to tell apart and fix them by changing marker shape, line style or direct labels, not only colour.
```

### 16. Alt text and data statement
```text
Write alt text (max 60 words) for this figure and a one-line statement of where the underlying data and the plotting script are stored, for the reproducibility section.
```

## Final checklist before submission

- [ ] The figure supports one clear claim
- [ ] Numbers match the results file
- [ ] Final width 89 or 183 mm, text 5 to 7 pt
- [ ] Colour-blind safe, no red/green, no rainbow
- [ ] Units and error bars defined in the caption
- [ ] Vector PDF, fonts embedded, text editable
- [ ] No AI-generated pixels in any data image
