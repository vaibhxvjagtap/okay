// Settings for your portrait. All positions are fractions of the photo:
// x: 0 = left edge, 1 = right edge   y: 0 = top, 1 = bottom.
//
// Easiest way to fill these in: open index.html, choose your photo, press C and click
// your eyes and chin. The page prints the numbers for you to paste here.
// Press D any time to see these shapes drawn over your photo.
//
// Your photo itself is NOT stored here. `node tools/embed-photo.js my-photo.jpg`
// writes it to my-portrait.js, which .gitignore keeps out of the repo.
window.PORTRAIT_SETTINGS = {
  // Eye centres and sizes, used for blinking and eyes that follow the cursor.
  eyes: [
    { x: 0.465, y: 0.323, w: 0.119, h: 0.028 },
    { x: 0.728, y: 0.338, w: 0.119, h: 0.028 }
  ],
  // Rough face oval (centre and half-size). Dark areas outside it are treated as hair.
  face: { x: 0.585, y: 0.385, w: 0.260, h: 0.185 },
  // Which way the wind blows the hair: x 1 = to the right, -1 = to the left; y -0.2 = slightly up.
  // Above 1 darkens mid-tones so eyes, brows and lips stand out more.
  gamma: 1.6,
  // Brightness of the darkest strokes (120 to 220), so dark hair shows on black.
  shadowLift: 190,
  wind: { x: 1, y: -0.2 },
  // Optional: dark clothing areas (polygons) so they breathe instead of blowing like hair.
  // Example: [[[0.05, 0.88], [0.20, 0.87], [0.25, 1.0], [0.05, 1.0]]]
  body: [[[0,0.65],[0.31,0.56],[0.36,0.66],[0.49,0.81],[0.59,0.67],[0.69,0.57],[1,0.70],[1,1],[0,1]]],
  // Optional: if a hand is visible, its outline (polygon)...
  hand: [],
  // ...and each finger as a line from knuckle to fingertip, e.g. [[0.23, 0.55], [0.26, 0.49], [0.29, 0.46]]
  fingers: []
};

window.PORTRAIT_SRC = "";   // filled in by my-portrait.js (your photo stays on your computer)
