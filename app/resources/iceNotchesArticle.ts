import type { ResourceArticle, ResourceBlock } from "./resourceData";

export const ICE_NOTCHES_MARKDOWN = `# What Are Ice Notches in a Bong? Decoding Those Little Dents in the Neck

Last checked: 2026-12-16

Hold a glass bong up to the light and look near the base of the neck. See those small dents pressed into the glass, often three of them, pointing inward? They're not a flaw, and the glassblower didn't sneeze. So, what are ice notches in a bong? They're small inward dents in the neck that hold ice cubes above the water. You'll also hear them called an ice catcher or an ice pinch. Same feature, different names. The Planet 60 decodes it step by step, from the jargon to the cleanup. Adults 19+ only.

## What are ice notches in a bong?

Ice notches in a bong are small dents pinched into the inside of the neck that create a ledge, so ice cubes sit there instead of dropping into the water below.

Here's how the parts line up, bottom to top:

| Part | What it does |
|---|---|
| Base / chamber | Holds the water |
| Bowl and stem | Where the flower sits and where the draw starts |
| Ice notches | A ledge in the neck that holds ice |
| Neck above the notches | Where the ice sits |
| Mouthpiece | The top opening |

Leafly's glossary describes an ice catcher as a point at the base of the neck with indents, letting the neck be filled with ice. Glass-shop glossaries call the same feature an "ice pinch": small inward points on the tube that act like a catch to keep the ice in.

### What these terms are not

- **Not a percolator.** A percolator is a separate piece inside the bong that breaks up the draw through water. Different job.
- **Not an ash catcher.** That's an add-on that sits between the bowl and the bong. Different job again.
- **Not a crack or a defect.** The notches are made on purpose, and they're rounded dents.
- **Not on every bong.** Plenty of bongs don't have them. Beaker and straight-tube shapes can come either way.

## What do ice notches actually do?

Ice notches let you add ice to the neck so the smoke cools down on its way up before it reaches you. That's a temperature thing, plain and simple.

Think of it as a two-step process:

| Step | What happens |
|---|---|
| 1. Through the water | Smoke bubbles up through the water in the chamber |
| 2. Past the ice | Smoke passes the ice in the neck and cools on the way |

That's all the ice is doing: lowering the temperature of what reaches the mouthpiece. Some people like it. Some never bother. Your call.

## How do you use ice in a bong, and does it change the water level?

You use ice in a bong by tilting the bong and letting a few small cubes slide down the neck until they rest on the notches, and yes, it changes the water level over time, because melting ice drips into the chamber.

Here's how to use ice in a bong, step by step:

1. **Start with less water.** Set the water a little lower than usual, because melt will top it up.
2. **Use small cubes.** Small enough to fit the neck but bigger than the gaps between the notches.
3. **Tilt the bong.** Let each cube slide gently down the inside of the neck. Leafly's glossary gives the same tip: angle it and let the ice slide in so you don't damage the glass.
4. **Don't overfill.** Two or three cubes is plenty to start.
5. **Check the water level during a session.** As the ice melts, the water rises.

### Why the water level matters

The ice melts. That water has to go somewhere, and it goes down into the chamber. If you started with a full chamber, the level can creep up toward the bowl. Leafly's glossary flags the same thing: keep the water low enough that melt water won't flood the bowl.

| Too much water + ice | Right amount |
|---|---|
| Water level creeps up toward the bowl | Room for melt without trouble |
| Splashing on a big draw | Steady, quiet bubbling |
| Pouring water off mid-session | Set it and check it |

## How do you clean around ice notches?

You clean around ice notches the same way you clean the rest of the bong: soak, swish and rinse, paying a little extra attention to the ledge, because residue loves to settle right there.

- **Empty the water and any leftover ice** after every session.
- **Rinse the neck** with warm water, tilting so it runs past the notches.
- **Soak and swish** for buildup, then rinse well.
- **Use a soft pipe brush** to reach just above and below the notches.
- **Dry fully** before the next use.

Never leave old melt water sitting in a bong. It's just old water at that point.

## Quick answers on what ice notches in a bong are

- **What are ice notches in a bong, in one line?** Small dents in the neck that hold ice above the water.
- **Is an ice catcher bong different?** No, "ice catcher bong" just means a bong with ice notches.
- **What's an ice pinch?** Another name for the same notches.
- **Do I have to use ice?** Not at all. The bong works the same without it.

Want more jargon decoded? Our explainer on [live resin vs live rosin](/resources/live-resin-vs-live-rosin) breaks down two other words people mix up.

## Drop by on Peter Robertson

What are ice notches in a bong? Now you know, from the dents to the drip. Still curious about glass terms? The Planet 60 is at 1098 Peter Robertson Blvd in Brampton, and we like a good jargon question. Adults 19+ only.

Bring government-issued photo ID.`;

const META_DESCRIPTION =
  "Ice notches in a bong are small inward dents in the neck that hold ice cubes above the water.";

function splitRow(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((cell) => cell.trim());
}

function isSeparator(cells: string[]): boolean {
  return cells.length > 0 && cells.every((cell) => /^:?-+:?$/.test(cell));
}

export function parseIceNotchesMarkdown(markdown: string): {
  title: string;
  lastChecked: string;
  blocks: ResourceBlock[];
} {
  if (markdown.includes("3.5")) throw new Error("ice notches article must not contain 3.5");
  const links = [...markdown.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)].map((match) => match[1]);
  if (links.some((href) => href !== "/resources/live-resin-vs-live-rosin")) {
    throw new Error("ice notches article has an unexpected link");
  }
  const lines = markdown.split("\n");
  const titleLine = lines[0] ?? "";
  if (!titleLine.startsWith("# ")) throw new Error("ice notches article is missing its title");
  const title = titleLine.slice(2);
  let lastChecked = "";
  const blocks: ResourceBlock[] = [];
  let index = 1;
  while (index < lines.length) {
    const line = lines[index];
    if (!line.trim()) {
      index += 1;
      continue;
    }
    if (line.startsWith("Last checked: ")) {
      lastChecked = line.slice("Last checked: ".length);
      index += 1;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push({ type: "h3", text: line.slice(4) });
      index += 1;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push({ type: "h2", text: line.slice(3) });
      index += 1;
      continue;
    }
    if (line.startsWith("|")) {
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].startsWith("|")) {
        tableLines.push(lines[index]);
        index += 1;
      }
      const parsed = tableLines.map(splitRow).filter((cells) => !isSeparator(cells));
      const headers = parsed[0];
      const rows = parsed.slice(1);
      if (!headers || rows.length === 0) throw new Error("ice notches article table is empty");
      blocks.push({ type: "table", headers, rows });
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^\d+\.\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "ol", items });
      continue;
    }
    if (/^-\s+/.test(line)) {
      const items: string[] = [];
      while (index < lines.length && /^-\s+/.test(lines[index])) {
        items.push(lines[index].replace(/^-\s+/, ""));
        index += 1;
      }
      blocks.push({ type: "list", items });
      continue;
    }
    blocks.push({ type: "p", text: line });
    index += 1;
  }
  if (!lastChecked) throw new Error("ice notches article is missing Last checked");
  if (blocks.length === 0) throw new Error("ice notches article body is empty");
  return { title, lastChecked, blocks };
}

const parsed = parseIceNotchesMarkdown(ICE_NOTCHES_MARKDOWN);
if (META_DESCRIPTION.length > 155) throw new Error("ice notches meta description is too long");

export const ICE_NOTCHES_ARTICLE: ResourceArticle = {
  path: "/resources/what-are-ice-notches-in-a-bong",
  slug: ["what-are-ice-notches-in-a-bong"],
  title: parsed.title,
  metaDescription: META_DESCRIPTION,
  eyebrow: "Glass terms",
  summary: META_DESCRIPTION,
  lastChecked: parsed.lastChecked,
  datePublished: "2026-12-22",
  dateModified: "2026-12-22",
  sections: [],
  quickLinks: [],
  blocks: parsed.blocks,
};
