# BinBuddy Bengaluru

A static web app that answers "which bin does this go in?" for Bengaluru households,
using only BBMP's published segregation guidance. Every answer shows the rule's source.
If an item is not in that guidance, it says so and does not guess.

Theme track: Rethinking Waste.

## What it does
- Search 40 household items; get the bin (wet/dry/sanitary/hazardous/e-waste/bulky), how to prepare it
  (rinse, dry, wrap in newspaper with a red cross), and how often it is collected.
- Notes where BBMP's two pages disagree (razors, medicines) instead of hiding it.
- Local tally (browser only) for a two-week household audit, including a count of "unsure" items.

## Problem and how success is measured
Problem: wrongly sorted household waste. Rinsed dry waste is recyclable; food-soiled dry waste and
mixed wet waste are not. Success metric: in a two-week household audit, the share of items a household
is unsure how to sort (the "unsure" and lookup counts) falls from week 1 to week 2, and the dry waste
bag stays clean. No results are claimed yet; the tool has not been field tested.

## Honest limits
- 40 items from two BBMP pages, not a full catalogue. Rules can change.
- Unofficial student project, not affiliated with BBMP.
- No photo recognition. Text search only.

## Run and test
Open `index.html` through any static server (it loads `data.json`), or use GitHub Pages.
`node test.js` runs 17 matching cases plus source and no-invention checks.

Data sources:
- https://apps.bbmpgov.in/SWM/Home/Forms/PublicInformation.aspx?page=FAQs
- https://site.bbmp.gov.in/departmentwebsites/swm/Sanitary%20Waste.html

MIT License.
