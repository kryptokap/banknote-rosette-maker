# <img src="img/mint.png" width="44" alt=""> Banknote Rosette Maker

Look closely at a banknote and you'll find woven circles of very fine line. Printers call the pattern guilloche, and it was used because it's hard to copy by hand.

This makes one from any word. Type a name, get its pattern, save it as an SVG or a PNG.

<img src="img/four.png" width="880" alt="Four woven circular patterns in green and gold on dark green, made from the words Copper, Orchard, Midnight and Harbor.">

*Copper, Orchard, Midnight and Harbor, all at the same settings.*

## Good For

- Certificates, gift vouchers, tickets and play money
- A pattern for each user or product, worked out from its name
- Logo sketches, stickers, plotter and laser drawings (the SVG is all lines, no fills)
- Showing a class what sine waves can do

## Try It

**[Open the Rosette Maker](https://kryptokap.github.io/banknote-rosette-maker/)** in your browser. There's nothing to install. You can also download this repository and open `index.html`, which works offline.

You can change the number of rings, the lines in each ring, the thickness and the three colors. The same word and settings always give the same picture, so you can throw the file away and make it again later.

## Use It in Your Own Code

```js
const { rosette } = require('./rosette.js');
const fs = require('fs');

fs.writeFileSync('copper.svg', rosette('Copper', {
  rings: 4,          // 1 to 6
  strands: 10,       // lines in each ring, 2 to 24
  line: 0.8,         // thickness
  ink: '#1f9e70',
  ink2: '#b8901a',
  paper: '#0a2c21'   // leave out for a see-through background
}));
```

In a web page, load `rosette.js` with a script tag and call `Rosette.rosette('Copper')`. It returns the SVG as text.

## How It Draws

1. The word becomes a number. Capitals and outside spaces don't count.
2. That number picks each ring's width, petal count and twist.
3. Each ring is a wavy circle drawn several times, with the wave moved along a little every time. Where the lines cross, you see the weave.

## Check It Yourself

Run `node test.js`. It checks that a word always gives the same pattern, that 2,000 test words all get different numbers, and that odd settings can't break the drawing. To see that nothing is sent anywhere, turn off your Wi-Fi and use it.

## Know Before You Use It

- It's decoration, not security. Anyone with the same word and settings gets the same pattern.
- Two words could land on the same pattern, though it's very unlikely.
- Many lines at the full 24 make a bigger file. Try 8 to 12 for the web.

## Files

| File | What it is |
|---|---|
| `rosette.js` | The pattern maker, with no other code needed |
| `index.html`, `page.js` | The page with the sliders |
| `test.js` | The checks |

## Why a Crypto Site Made This

[KryptoKap](https://kryptokap.com/) looks like a banknote on purpose, with a rosette turning behind the numbers on its front page. If you like the look, see [today's crypto market drawn as a banknote](https://kryptokap.com/note/).

MIT License. Use it anywhere, including paid work. Found a bug? Open an issue.
