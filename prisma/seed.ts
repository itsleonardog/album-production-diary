import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

type SeedEntry = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  publishedAt: Date | null;
};

/**
 * Idempotent development seed for the public production diary.
 * Entries are matched by `slug`, so re-running the script is safe.
 */
const entries: SeedEntry[] = [
  {
    slug: "week-1-first-sketches",
    title: "Week 1: First Sketches",
    excerpt:
      "Three half-finished piano ideas, one borrowed upright and a room that finally sounds warm enough to record in.",
    published: true,
    publishedAt: new Date("2026-11-14T10:00:00.000Z"),
    content: `The first week was mostly about listening. I moved the upright against the north wall, closed the curtains, and played the same four bars over and over until the room stopped fighting back.

## Building a palette from one chord

Everything on this record starts from a single voicing: an open F major with the ninth on top, played softly enough that the felt hammers barely reach the strings. From there I sketched three directions:

- A slow ballad that never quite resolves
- A circular figure in 5/4 built on a moving bass line
- A drone piece with prepared piano harmonics

> Melancholy is not the opposite of hope. It is usually the room hope lives in.

None of these are songs yet, but they share a temperature, and that feels more important right now than structure.

### Notes on the setup

The signal chain is deliberately simple: two ribbon mics in a wide pair, no compression on the way in, and a \`grace note\` left in whenever the pedal squeaks. Those imperfections are the reason the takes sound human.`,
  },
  {
    slug: "week-2-layers",
    title: "Week 2: Layers and Textures",
    excerpt:
      "Dubbing felt piano with tape-saturated pads, and learning when a layer is helping and when it is only hiding.",
    published: true,
    publishedAt: new Date("2026-11-28T10:00:00.000Z"),
    content: `This week was about stacking. The first sketch now has a second piano part played an octave up with the soft pedal down, plus a pad that I recorded through an old cassette deck to blur the attack.

## Where the layers come from

Most of the texture is not new material — it is the same performance, re-amped, filtered or slowed down. That keeps the harmony honest:

- Piano, close pair, played at half volume
- A pad version of the same chord sent through tape
- Room mics pushed until the hiss becomes part of the chord

> If a layer needs to be loud to be heard, it is probably the wrong layer.

I also spent an evening listening to records that do this well, especially the way [Nils Frahm](https://www.nilsfrahm.com/) lets mechanical noise sit in the foreground.

### The honest test

The rule for the week: mute everything, play the main part, then add one layer at a time. If the third layer does not change the emotional temperature, it goes. \`less\` is still the hardest instrument to play.`,
  },
  {
    slug: "week-3-untitled",
    title: "Week 3: Untitled",
    excerpt:
      "Draft notes. Not ready to be read: a loose sketch of the third piece and a list of questions.",
    published: false,
    publishedAt: null,
    content: `Draft in progress.

## Questions to answer

- Does the third piece need a melody at all?
- Should the tape hiss be printed or added in the mix?
- Is 5/4 too self-conscious for a closing track?

> Placeholder note: keep this one hidden until there is something worth saying.

The rest of this entry is \`work in progress\`.`,
  },
];

async function main() {
  for (const entry of entries) {
    const { slug, ...data } = entry;

    await prisma.diaryEntry.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
  }

  console.log(`Seeded ${entries.length} diary entries.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
