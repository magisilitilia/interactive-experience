# Humphry's Scavenger Hunt

An interactive storybook built in p5.js. Walk Humphry across the pages of an old book of 17th-century engravings, find the hidden hot air balloons and gold stars, and get close to the illustrations to bring them to life: arrows fly, a tiger swishes its tail, Medusa hisses, and the trumpets sound.

![An open book of fortification engravings with a hot air balloon and a gold star hidden on the pages, and Collectibles and Instructions panels below](screenshots/preview.jpg)

**▶ [Play it in your browser](https://magisilitilia.github.io/interactive-experience/)** · **[View the sketch in the p5.js editor](https://editor.p5js.org/alissa.barendse/sketches/k57nHpST9)**

*Project 2: Interactive Experience · Programming for Digital Media · UCF Digital Media MA · Fall 2026*

---

## How to play

| Input | What it does |
|---|---|
| Click **Click to Start** | Open the book |
| Arrow keys | Move Humphry around the page |
| Walk off the right edge | Turn to the next page (walk off the left edge to go back) |
| `R` | Restart from the cover at any time |
| `D` | Toggle the coordinate helper (a debug tool for placing things) |

Walk into a balloon or star to collect it. It glides down into the **Collectibles** tray. At the back cover you'll see how many of the 16 you found.

## The experience

The book has a cover, four spreads, and a back cover. Each spread is a different engraving with its own surprise when Humphry gets close:

1. **The star fort:** arrows fly from the battle scene
2. **Stargazing:** a tiger's paws move and its tail swishes
3. **Beware Medusa!:** Medusa hisses
4. **Wind and trumpets:** a flying figure is caught by the wind, and a trumpet sounds

Each page turn plays as a short flip-book animation with a page-turn sound.

## Assignment checklist

| Requirement | Where it is |
|---|---|
| Interactive experience in p5.js | Arrow-key movement, click to start, proximity-triggered animations |
| Public domain art | 17th-century engravings (see Credits) |
| At least 1 programmed animation | Page-turn flip books, the two-pose walk cycle, hotspot animations, and collectibles that `lerp()` into the tray |
| At least 2 custom functions | `playAnimation()`, `updateHotspots()`, `checkBalloons()`, `drawTray()`, `resetGame()`, and more |
| At least 1 loop | `for...of` loops over the balloons, stars, and hotspots every frame |
| At least 1 array | `balloons`, `stars`, `hotspots`, and the animation frame lists |
| Nested conditionals | Room transitions in `draw()`: which edge was reached, then which page you're on |
| At least 3 variable types | Boolean `showDebug`, integer `foundCount`, float positions from `lerp()`, string `current`, plus arrays and objects |
| Music and sound effects | Looping violin music plus a sound for every page turn, collectible, and hotspot |
| Reset without refreshing | Press `R` |
| 1 link to an external website | **Art Sources ↗** on the back cover opens the Public Domain Image Archive |

## Design notes

- The player enters each page on the left and leaves on the right, so moving through the story feels like reading.
- Every animation is triggered by getting close to something rather than by clicking, which rewards exploring every corner of the page.

## Files

```
index.html        loads p5.js, p5.sound, and the fonts
sketch.js         all logic
style.css         page styles
images/           book pages, page-turn and hotspot frames, Humphry, balloon, star
sounds/           music and sound effects
```

## Run it yourself

The easiest way is the [live version](https://magisilitilia.github.io/interactive-experience/) or the p5.js editor link above.

To run it locally, the files have to be served from a local web server (browsers block loading images straight from your hard drive). In VS Code, install the **Live Server** extension, open this folder, right-click `index.html`, and choose **Open with Live Server**.

## Credits

**Source art (public domain)**
- Allain Manesson Mallet, *Arbeid van Mars*, 17th-century fortification engravings: the star fort pages
- Engravings from the [Public Domain Image Archive](https://pdimagearchive.org/galleries/style/engraving/random/desc)

**AI usage**
- Claude code was used as a partner and an instructor for this project. All code was retyped into the p5js web editor to ensure that every line was reviewed.
- Gemini Nano Banana was used to help generate the opening of the book animations.. All page animations were created in photoshop myself.

**Other**
- Built with [p5.js](https://p5js.org/) and [p5.sound](https://p5js.org/reference/p5.sound/)
- Font: Garamond Premier Pro via Adobe Fonts
