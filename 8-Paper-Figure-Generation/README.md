<div align="center">

# Paper Figure Generation

### Plan, prompt, design and check figures that journals accept

**Three skills and a prompt library for result plots, architecture diagrams and illustrations, built on Nature / Springer Nature figure rules.**

</div>

---

## Why this folder exists

Good figures decide whether a reviewer understands your paper in two minutes. Most rejected figures fail for the same reasons: tiny text, rainbow colours, raster images where vector was needed, a diagram that tries to show everything, or a figure that does not answer a question. An AI model can help with all of this, but only if it gets a **clear prompt** and a **fixed set of rules**. This folder gives you both.

## What is inside

| Item | Use it for |
|---|---|
| `paper-figure/` | **Data plots and tables.** Reads your results files and writes the plotting scripts, LaTeX include snippets and a quality review. |
| `paper-illustration/` | **Architecture and method diagrams** with AI image generation (Gemini), supervised and refined step by step. |
| `paper-illustration-image2/` | The same idea through a Codex image bridge. Experimental alternative. |
| `PROMPTS.md` | **Copy-and-paste prompts** for every figure type, from planning to caption and final check. Works in any chat. |

## How people design a paper figure (the workflow)

1. **Start with the claim, not the picture.** Write one sentence: "This figure shows that X beats Y because Z." If you cannot, the figure is not ready.
2. **Pick the figure type** from the claim:

| You want to show | Use |
|---|---|
| A method or system | Architecture or pipeline diagram |
| One method beats others | Grouped bars or a table, with error bars |
| Change over time or training | Line plot with confidence bands |
| Which parts matter | Ablation bars or a small table |
| Classification quality | Confusion matrix, ROC or PR curve |
| Relationships in many variables | Heatmap |
| A story with several steps | Multi-panel figure (a, b, c) |
| The whole paper at a glance | Graphical abstract |

3. **Choose the tool** for the job:

| Tool | Best for |
|---|---|
| Python (matplotlib, seaborn), R (ggplot2), SigmaPlot, Origin | Anything made from data. Scripts are repeatable. |
| draw.io, Figma, Inkscape, Illustrator, PowerPoint (saved as PDF) | Diagrams and layouts. Keep text editable. |
| TikZ / LaTeX | Diagrams that must match the paper font exactly. |
| BioRender | Biology and medical illustrations. Check its licence terms for publication. |
| AI image generators | Concept art and backgrounds only. Not for data, and not for any image presented as a measurement. |

4. **Draft in grey**, check the message, then add colour.
5. **Apply the style rules** below.
6. **Export** as vector PDF at the final print size.
7. **Review**: print it at final size; can you read every label? Can a colour-blind reader tell series apart?

## Style rules (Nature / Springer Nature)

A target journal's own rules always win. Otherwise:

| Item | Rule |
|---|---|
| Width | 89 mm (one column) or 183 mm (two columns). Max height 170 mm. |
| Text | Arial or Helvetica, 5 to 7 pt. Panel labels 8 pt bold lowercase: **a**, **b**, **c**. |
| Colour | RGB, colour-blind safe palette, **no red and green together, no rainbow scales**. Never use colour alone to carry meaning. |
| Palette (Wong) | `#000000` `#E69F00` `#56B4E9` `#009E73` `#F0E442` `#0072B2` `#D55E00` `#CC79A7` |
| Axes | Labelled with units in brackets: `Time (s)`. No gridlines, no 3D, no shadows. |
| Lines | 0.25 to 1 pt. |
| Format | Vector PDF (or EPS, AI) for plots and diagrams. Photos at 300 dpi or more at final size. Fonts embedded and text editable. |
| Integrity | No generative AI on image data. Contrast changes apply to the whole image. Keep originals. |

Python starter (put at the top of plotting scripts):

```python
import matplotlib as mpl
mpl.rcParams.update({
    "pdf.fonttype": 42, "font.family": "sans-serif",
    "font.sans-serif": ["Arial", "Helvetica", "DejaVu Sans"],
    "font.size": 7, "axes.labelsize": 7, "xtick.labelsize": 6, "ytick.labelsize": 6,
    "legend.fontsize": 6, "axes.linewidth": 0.5, "lines.linewidth": 1.0,
    "axes.spines.top": False, "axes.spines.right": False, "legend.frameon": False,
    "savefig.dpi": 450,
    "axes.prop_cycle": mpl.cycler(color=["#0072B2", "#E69F00", "#009E73", "#D55E00", "#CC79A7", "#56B4E9"]),
})
# make the figure 89 mm wide: figsize=(89/25.4, 60/25.4)
```

## How to prompt well: the five-part recipe

Weak prompt: "make a nice figure of my results."

Strong prompt has five parts. `PROMPTS.md` gives you ready-made versions.

1. **Claim**: what the figure must prove.
2. **Data**: file name, columns, units, number of runs. Never ask the model to make up numbers.
3. **Form**: figure type, size (89 or 183 mm), panels, order of series.
4. **Rules**: fonts, palette, vector export, the style rules above.
5. **Output**: runnable script, caption, and a checklist of what it verified.

## Quick start

1. Open `PROMPTS.md`, pick the prompt that matches your figure.
2. Fill in the brackets with your claim and data file.
3. Run the script it returns, look at the result, and use the review prompt (prompt 12) to improve it.
4. For the Claude Code skills, copy the folders into your skills folder and say: `generate figures from results/` or `illustrate this method`.

## Limits and honesty

- AI-generated illustrations are good for method overviews. Check every label, arrow and number by hand: models often draw wrong connections.
- Plots must come from your real results files. If a number is not in the data, it must not be in the figure.
- Some journals restrict AI-generated images. Read the policy before submitting.
