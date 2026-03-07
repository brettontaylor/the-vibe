# how to add your vibe

no rules. no agenda. just vibe.

---

## the one rule

your vibe must fit in a `render(el)` function.
`el` is a `<div>` — 300px wide, 220px tall.
what happens inside is entirely up to you.

---

## step by step

**1. clone the repo**
```sh
git clone https://github.com/YOUR_USERNAME/the-vibe.git
cd the-vibe
```

**2. open it with claude code**
```sh
claude
```
tell claude what kind of vibe you want. ideas:
- "make me a lissajous curve that reacts to mouse movement"
- "spinning 3d wireframe cube in red"
- "cellular automata with neon colors"
- "just a really satisfying bouncing ball"
- literally anything

**3. create your vibe file** (optional but tidy)
```sh
# vibes/yourname.js
```
or just write it inline in `vibes/index.js`

**4. register your vibe**

open `vibes/index.js` and add your entry to the `VIBES` array:

```js
{
  id: 'yourname',
  author: 'Your Name',
  title: 'what is your vibe',
  render(el) {
    // your code here
    const canvas = document.createElement('canvas');
    canvas.width = 300;
    canvas.height = 220;
    el.appendChild(canvas);
    // etc
  }
},
```

**5. test it**
```sh
open index.html
# or use any local server
npx serve .
```

**6. push & PR**
```sh
git checkout -b vibe/yourname
git add .
git commit -m "✦ add vibe: yourname — what is your vibe"
git push origin vibe/yourname
```
then open a pull request. you're on the wall. 🎉

---

## tips

- `canvas` is your best friend
- `requestAnimationFrame` makes things move
- `el.addEventListener('mousemove', ...)` makes things interactive
- you can use any inline JS — no bundler, no build step
- external scripts? add a `<script>` tag to `index.html` first
- broken vibe? it just shows an error card, won't break anyone else's

---

## spirit of the thing

this isn't about being impressive.
it's about showing up and making something.
a blinking square counts. a haiku in a div counts.
the point is you were here.

✦
