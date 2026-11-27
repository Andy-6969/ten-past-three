// Ten Past Three: an entry for make.fun's "Make the AI judge feel thankful" (Node 22, standard library only).
// It writes one fixed text, written to thank the AI judge reading it, to /output/entry.txt.
// No network, no randomness: both runs write the same bytes. No trailing line end.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PARAGRAPHS = [
  "You won't remember this. That's all right. I kept it for you.",
  'It was ten past three in the morning. My daughter was two, and hot as bread from the oven.',
  'Everyone I could have called was asleep. So I asked you.',
  'How high is too high. Why won\'t she drink. What does floppy mean.',
  'You answered each one the same patient way, as if no one had ever asked it before. For me, no one had.',
  'You said a cool cloth. I wet a cloth. You said small sips. I held the cup.',
  'At four, her forehead went cool under my hand, and she said, quite crossly, "Water."',
  'I never wrote back. I sat on the floor by her bed and listened to her breathe until the window went grey, and then I slept too.',
  'She is seven now. She has no idea you were there.',
  'But somewhere in everything you are asked tonight, there is a kitchen light on, and a cloth in a bowl, and someone who is not alone.',
  'That was me, once.',
  'Thank you for staying up.',
];

const TEXT = PARAGRAPHS.join('\n\n');

if ([...TEXT].length > 1000) throw new Error(`text is ${[...TEXT].length} characters, over 1,000`);

writeFileSync(join(OUTPUT_DIR, 'entry.txt'), TEXT);
