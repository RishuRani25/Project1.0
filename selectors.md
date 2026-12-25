# LinkedIn CSS Selectors Log

## Day 2 – Inspecting LinkedIn Elements

### 1. Profile Card Container

```css
#com\.linkedin\.sdui\.profile\.card\.refACoAAEWehncBKL2oo5OiZ6sXj9NZwPpcHQc-EWcTopcard
```

Purpose: Identifies the main LinkedIn profile card.

### 2. Name / Headline Text

```css
#com\.linkedin\.sdui\.profile\.card\.refACoAAEWehncBKL2oo5OiZ6sXj9NZwPpcHQc-EWcTopcard > div > section > div > div > div.g1zkf6.g1zjlo.g1zjl5.g1zjmo.g1zjm5.g1zazb.g1zg3w.g1zia2.g1ziah.g1zias.g1zg7w.g1zbnz.g1zkfn > div.g1zazb.g1zg4c.g1zia2.g1ziac.g1zias.g1zg8c.g1zgj0.g1zkfn > div.g1zg48.g1za2n.g1zf2g.g1zgi8.g1zkfn > div > div.g1zazb.g1zg4c.g1zia2.g1ziac.g1ziat.g1zg7g.g1zkfn > div:nth-child(1) > div > a > div > div > h2
```

Purpose: Targets the person's name heading.

### 3. Connect Button / Label

```css
#com\.linkedin\.sdui\.profile\.card\.refACoAAEWehncBKL2oo5OiZ6sXj9NZwPpcHQc-EWcTopcard > div > section > div > div > div.g1zkf6.g1zjlo.g1zjl5.g1zjmo.g1zjm5.g1zazb.g1zg3w.g1zia2.g1ziah.g1zias.g1zg7w.g1zbnz.g1zkfn > div.g1zay3.g1zkfn > div > div.g1za2n.g1zf2g.g1zgis.g1za35.g1za3y.g1zkfn > div > div:nth-child(1) > div > div > a > span
```

Purpose: Targets the Connect text inside a link. The parent `<a>` is the clickable element.

## CSS Selector Concepts

- Class selector (.) selects elements using class names.
- Attribute selector ([aria-label]) selects elements using HTML attributes.
- ID selector (#) selects elements using an ID.
- Child combinator (>) selects direct children.

**Note:** These selectors were copied from Chrome DevTools and may change when LinkedIn updates its HTML.
