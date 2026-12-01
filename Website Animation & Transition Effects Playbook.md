# Website Animation & Transition Effects Playbook

A complete reference of animation and transition effects that make a website feel modern, smooth and attractive. Each effect lists the **target object**, the **movement**, the **timing/easing**, the **trigger**, and ready-to-use code.

## 1. How to Read Every Effect

Every effect is described with the same six properties:

| Property | Meaning |
| --- | --- |
| **Target** | The element that animates (button, card, image, heading, navbar, background…) |
| **Movement** | What changes: position, scale, rotation, opacity, color, blur, clip |
| **Duration** | How long it runs (ms or s) |
| **Easing** | The speed curve (slow-in, slow-out, bounce…) |
| **Delay / Stagger** | Wait time before start, or offset between several items |
| **Trigger** | Page load, scroll into view, hover, click, focus, time loop |

## 2. Timing & Easing Cheat Sheet

### Duration guide

| Use case | Duration |
| --- | --- |
| Micro-interaction (hover, toggle, ripple) | 100–200 ms |
| Small UI change (dropdown, tooltip) | 200–300 ms |
| Card/section entrance | 400–700 ms |
| Page transition / modal | 300–500 ms |
| Hero intro / big storytelling | 800–1500 ms |
| Ambient loops (floating, gradients) | 4–20 s |

### Easing guide

| Name | CSS value | Feel / best for |
| --- | --- | --- |
| ease-out | `cubic-bezier(0.16, 1, 0.3, 1)` | Entrances, elements arriving (most used) |
| ease-in | `cubic-bezier(0.7, 0, 0.84, 0)` | Exits, elements leaving |
| ease-in-out | `cubic-bezier(0.65, 0, 0.35, 1)` | Moving between two states |
| Back / overshoot | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful pops, buttons, badges |
| Spring-like | `linear(0, 0.6 20%, 1.1 45%, 0.97 70%, 1)` | Bouncy, natural motion |
| Linear | `linear` | Loops, marquees, progress bars |

### Reusable CSS variables

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-back: cubic-bezier(0.34, 1.56, 0.64, 1);
  --fast: 150ms;
  --base: 300ms;
  --slow: 700ms;
}
```

## 3. Page Load / Entrance Animations

### 3.1 Fade In

- **Target:** Any section, heading, image
- **Movement:** Opacity 0 → 1
- **Duration/Easing:** 600 ms, ease-out
- **Trigger:** Page load

```css
.fade-in { animation: fadeIn 600ms var(--ease-out) both; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
```

### 3.2 Fade Up (most popular)

- **Target:** Headings, paragraphs, cards
- **Movement:** Moves up 30 px while fading in
- **Duration/Easing:** 700 ms, ease-out

```css
.fade-up { animation: fadeUp 700ms var(--ease-out) both; }
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}
```

### 3.3 Slide In (Left / Right)

- **Target:** Hero image, side panels, sidebars
- **Movement:** translateX ±80 px → 0
- **Duration/Easing:** 800 ms, ease-out

```css
@keyframes slideLeft  { from { opacity:0; transform: translateX(-80px);} to { opacity:1; transform:none;} }
@keyframes slideRight { from { opacity:0; transform: translateX(80px);}  to { opacity:1; transform:none;} }
```

### 3.4 Zoom / Scale In

- **Target:** Logo, hero image, modal, product photo
- **Movement:** scale 0.8 → 1 with fade
- **Duration/Easing:** 500 ms, back easing for a pop

```css
@keyframes zoomIn { from { opacity:0; transform: scale(0.8);} to { opacity:1; transform: scale(1);} }
.zoom-in { animation: zoomIn 500ms var(--ease-back) both; }
```

### 3.5 Blur-to-Sharp Reveal

- **Target:** Hero headline, background image
- **Movement:** blur(20px) → blur(0) with fade
- **Duration:** 900 ms

```css
@keyframes blurIn { from { opacity:0; filter: blur(20px);} to { opacity:1; filter: blur(0);} }
```

### 3.6 Clip-Path / Mask Reveal

- **Target:** Images, banners, section titles
- **Movement:** Element is uncovered like a curtain, left → right or bottom → top
- **Duration/Easing:** 1000 ms, ease-in-out

```css
@keyframes wipe {
  from { clip-path: inset(0 100% 0 0); }
  to   { clip-path: inset(0 0 0 0); }
}
.reveal-img { animation: wipe 1000ms var(--ease-in-out) both; }
```

### 3.7 Staggered Entrance (cascade)

- **Target:** Lists, grids, nav links, feature cards
- **Movement:** Each child fades up one after another
- **Stagger:** 80–120 ms between items

```css
.stagger > * { opacity: 0; animation: fadeUp 600ms var(--ease-out) forwards; }
.stagger > *:nth-child(1) { animation-delay: 0ms; }
.stagger > *:nth-child(2) { animation-delay: 100ms; }
.stagger > *:nth-child(3) { animation-delay: 200ms; }
.stagger > *:nth-child(4) { animation-delay: 300ms; }
```

### 3.8 Rotate / Flip Entrance

- **Target:** Icons, badges, cards
- **Movement:** rotate(-15deg) + scale(0.8) → normal
- **Duration:** 600 ms

## 4. Scroll Animations

### 4.1 Scroll Reveal (IntersectionObserver)

- **Target:** Any block that should animate when it enters the screen
- **Movement:** Fade up when 20% visible
- **Trigger:** Scroll

```css
.reveal { opacity: 0; transform: translateY(40px);
  transition: opacity 700ms var(--ease-out), transform 700ms var(--ease-out); }
.reveal.visible { opacity: 1; transform: none; }
```

```javascript
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.2 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
```

### 4.2 Parallax

- **Target:** Background images, floating shapes, hero layers
- **Movement:** Background moves slower (0.3–0.6×) than the foreground when scrolling
- **Timing:** Linked to scroll (no fixed duration)

```css
.parallax { background-attachment: fixed; background-size: cover; background-position: center; }
```

```javascript
window.addEventListener('scroll', () => {
  document.querySelectorAll('[data-speed]').forEach(el => {
    el.style.transform = `translateY(${window.scrollY * el.dataset.speed}px)`;
  });
}, { passive: true });
```

### 4.3 Native Scroll-Driven Animation (modern CSS)

- **Target:** Anything; runs without JavaScript
- **Movement:** Animation progress tied to scroll position

```css
@keyframes grow { from { transform: scale(0.7); opacity: 0; } to { transform: scale(1); opacity: 1; } }
.card { animation: grow linear both; animation-timeline: view(); animation-range: entry 0% cover 40%; }
```

### 4.4 Scroll Progress Bar

- **Target:** Thin bar at the top of the page
- **Movement:** Width 0% → 100% as the page scrolls

```css
.progress { position: fixed; top: 0; left: 0; height: 4px; background: #6c5ce7;
  transform-origin: 0 50%; animation: fill linear; animation-timeline: scroll(root); }
@keyframes fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

### 4.5 Sticky Stacking Cards

- **Target:** A list of cards
- **Movement:** Each card sticks and the next one slides over it

```css
.stack-card { position: sticky; top: 80px; }
```

### 4.6 Horizontal Scroll Section

- **Target:** Gallery, timeline, product showcase
- **Movement:** Vertical scroll drives sideways motion (use GSAP ScrollTrigger with `pin: true`)

### 4.7 Scroll Snap

- **Target:** Full-screen sections, carousels
- **Movement:** Page locks neatly on each section

```css
html { scroll-snap-type: y mandatory; scroll-behavior: smooth; }
section { scroll-snap-align: start; min-height: 100vh; }
```

### 4.8 Number Counter on Scroll

- **Target:** Stats (10K users, 99% satisfaction)
- **Movement:** Number counts from 0 to value
- **Duration:** 1500–2000 ms, ease-out

```javascript
function countUp(el, end, duration = 1800) {
  const start = performance.now();
  const tick = now => {
    const p = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(end * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}
```

## 5. Hover Effects

### 5.1 Button Lift + Glow

- **Target:** Primary buttons
- **Movement:** Moves up 3 px, gains a colored shadow
- **Duration:** 200 ms

```css
.btn { transition: transform 200ms var(--ease-out), box-shadow 200ms; }
.btn:hover { transform: translateY(-3px); box-shadow: 0 10px 25px rgba(108, 92, 231, .45); }
.btn:active { transform: translateY(0) scale(0.97); }
```

### 5.2 Button Fill Sweep

- **Target:** Outline buttons
- **Movement:** A colored layer sweeps across from the left
- **Duration:** 350 ms

```css
.btn-sweep { position: relative; overflow: hidden; z-index: 0; }
.btn-sweep::before { content: ''; position: absolute; inset: 0; background: #6c5ce7;
  transform: translateX(-100%); transition: transform 350ms var(--ease-out); z-index: -1; }
.btn-sweep:hover::before { transform: translateX(0); }
```

### 5.3 Card Lift

- **Target:** Product, blog and pricing cards
- **Movement:** Rises 8 px, shadow grows
- **Duration:** 300 ms

```css
.card { transition: transform 300ms var(--ease-out), box-shadow 300ms; }
.card:hover { transform: translateY(-8px); box-shadow: 0 20px 40px rgba(0,0,0,.18); }
```

### 5.4 Image Zoom in Frame

- **Target:** Gallery and blog thumbnails
- **Movement:** Image scales to 1.1 inside a fixed frame
- **Duration:** 600 ms

```css
.thumb { overflow: hidden; }
.thumb img { transition: transform 600ms var(--ease-out); }
.thumb:hover img { transform: scale(1.1); }
```

### 5.5 Animated Underline

- **Target:** Nav links, text links
- **Movement:** Line grows from left to right
- **Duration:** 300 ms

```css
a.link { position: relative; }
a.link::after { content: ''; position: absolute; left: 0; bottom: -4px; width: 100%; height: 2px;
  background: currentColor; transform: scaleX(0); transform-origin: right; transition: transform 300ms var(--ease-out); }
a.link:hover::after { transform: scaleX(1); transform-origin: left; }
```

### 5.6 Overlay Slide-Up Caption

- **Target:** Image cards, portfolio items
- **Movement:** Dark overlay with text slides up from the bottom

### 5.7 Tilt / 3D Card (perspective)

- **Target:** Cards, product images
- **Movement:** Card rotates toward the mouse position

```css
.tilt { transform-style: preserve-3d; perspective: 800px; }
```

```javascript
card.addEventListener('mousemove', e => {
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.transform = `rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
});
card.addEventListener('mouseleave', () => card.style.transform = '');
```

### 5.8 Magnetic Button

- **Target:** CTA buttons
- **Movement:** Button is gently pulled toward the cursor within \~80 px
- **Easing:** Smooth lerp or spring

### 5.9 Icon Wiggle / Spin

- **Target:** Icons, social links
- **Movement:** Rotate 360° or shake ±10°
- **Duration:** 400 ms

### 5.10 Gradient Border Glow

- **Target:** Cards, inputs
- **Movement:** Rotating conic-gradient border

```css
@property --angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
.glow { border: 2px solid transparent;
  background: linear-gradient(#111,#111) padding-box, conic-gradient(from var(--angle), #6c5ce7, #00cec9, #6c5ce7) border-box;
  animation: spin 4s linear infinite; }
@keyframes spin { to { --angle: 360deg; } }
```

## 6. Text Animations

### 6.1 Typewriter

- **Target:** Hero tagline
- **Movement:** Characters appear one by one with a blinking cursor
- **Timing:** 80–100 ms per character

```css
.type { width: 0; overflow: hidden; white-space: nowrap; border-right: 3px solid;
  animation: typing 3s steps(30) forwards, blink .7s step-end infinite; }
@keyframes typing { to { width: 30ch; } }
@keyframes blink { 50% { border-color: transparent; } }
```

### 6.2 Word / Letter Split Reveal

- **Target:** Big headlines
- **Movement:** Each word or letter slides up from behind a mask
- **Stagger:** 40–60 ms per letter, 100 ms per word

### 6.3 Gradient Text Shift

- **Target:** Brand names, headings
- **Movement:** Gradient slides across the text

```css
.gradient-text { background: linear-gradient(90deg,#6c5ce7,#00cec9,#fd79a8,#6c5ce7);
  background-size: 300% 100%; -webkit-background-clip: text; color: transparent; animation: shift 6s linear infinite; }
@keyframes shift { to { background-position: 300% 0; } }
```

### 6.4 Marquee / Infinite Ticker

- **Target:** Logo strips, announcement bars
- **Movement:** Continuous horizontal scroll
- **Timing:** 20–40 s, linear

```css
.marquee-track { display: flex; width: max-content; animation: marquee 30s linear infinite; }
@keyframes marquee { to { transform: translateX(-50%); } }
```

### 6.5 Text Scramble / Glitch

- **Target:** Tech or gaming headings
- **Movement:** Random characters resolve into the final text

### 6.6 Rotating Words

- **Target:** “We build \[websites / apps / brands\]”
- **Movement:** Words swap with a vertical slide
- **Timing:** 2.5 s per word

### 6.7 Highlight Marker Draw

- **Target:** Important words
- **Movement:** A colored highlight draws behind text

```css
.mark { background: linear-gradient(#ffeaa7,#ffeaa7) no-repeat 0 90% / 0% 40%; transition: background-size 600ms var(--ease-out); }
.mark.visible { background-size: 100% 40%; }
```

## 7. Navigation & Menu Effects

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Sticky shrink header | Navbar | Height 90 → 60 px, blur + shadow appear on scroll | 300 ms |
| Hide on scroll down, show on scroll up | Navbar | translateY(-100%) ↔ 0 | 300 ms |
| Hamburger → X | Menu icon | Bars rotate ±45° and the middle bar fades | 250 ms |
| Full-screen overlay menu | Menu | Circle clip-path expands from the button | 600 ms |
| Dropdown fade-slide | Submenu | opacity + translateY(10px → 0) | 200 ms |
| Mega-menu stagger | Menu items | Items fade up one by one | 60 ms stagger |
| Active tab indicator | Tab underline | Bar glides between tabs | 350 ms |
| Slide-in sidebar | Drawer | translateX(-100% → 0) with dimmed backdrop | 350 ms |

```css
.header { transition: height 300ms, background 300ms, box-shadow 300ms, backdrop-filter 300ms; }
.header.scrolled { height: 60px; background: rgba(255,255,255,.8); backdrop-filter: blur(12px); box-shadow: 0 4px 20px rgba(0,0,0,.08); }

.dropdown { opacity: 0; transform: translateY(10px); pointer-events: none; transition: 200ms var(--ease-out); }
.has-menu:hover .dropdown { opacity: 1; transform: none; pointer-events: auto; }
```

## 8. Page Transitions

### 8.1 View Transitions API (smoothest)

- **Target:** Whole page or a shared element (e.g. a thumbnail that grows into a hero image)
- **Movement:** Cross-fade, slide or morph between pages
- **Duration:** 300–500 ms

```css
@view-transition { navigation: auto; }
::view-transition-old(root) { animation: 300ms ease-in both fadeOut; }
::view-transition-new(root) { animation: 400ms var(--ease-out) both fadeIn; }
.product-img { view-transition-name: product; }
```

```javascript
document.startViewTransition(() => updateDOM());
```

### 8.2 Curtain / Wipe Transition

- **Target:** Full-screen colored panel
- **Movement:** Panel slides up to cover the old page, then slides away to reveal the new one
- **Timing:** 500 ms cover + 500 ms reveal

### 8.3 Slide Page Transition

- **Movement:** Old page exits left, new page enters from the right (reverse on Back)

### 8.4 Preloader → Reveal

- **Target:** Logo / percentage counter on a full-screen loader
- **Movement:** Counter reaches 100%, loader slides up, the hero animates in

## 9. Background Effects

### 9.1 Animated Gradient

```css
.bg { background: linear-gradient(-45deg,#ee7752,#e73c7e,#23a6d5,#23d5ab); background-size: 400% 400%; animation: gradientMove 15s ease infinite; }
@keyframes gradientMove { 0%,100% { background-position: 0 50%; } 50% { background-position: 100% 50%; } }
```

### 9.2 Floating Blobs / Orbs

- **Target:** Blurred colored circles behind content
- **Movement:** Slow drifting and scaling
- **Timing:** 12–20 s, ease-in-out, infinite alternate

```css
.blob { position: absolute; width: 400px; height: 400px; border-radius: 50%; background: #6c5ce7; filter: blur(90px); opacity: .5; animation: float 14s ease-in-out infinite alternate; }
@keyframes float { to { transform: translate(80px,-60px) scale(1.2); } }
```

### 9.3 Particles / Network Lines

- **Target:** Hero canvas
- **Movement:** Dots drift and connect with lines; they react to the mouse (use tsParticles)

### 9.4 Aurora / Mesh Gradient

- **Movement:** Multiple blurred gradients moving independently for a glowing, premium look

### 9.5 Grid / Noise Overlay

- **Movement:** Subtle moving grain or a faint animated grid for texture

### 9.6 Video / Ken Burns Background

- **Target:** Hero image
- **Movement:** Very slow zoom (1 → 1.15) and pan over 20 s

### 9.7 Glassmorphism

```css
.glass { background: rgba(255,255,255,.12); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,.25); border-radius: 16px; }
```

## 10. Cursor Effects

| Effect | Target | Movement |
| --- | --- | --- |
| Custom follower circle | Cursor | A ring follows the mouse with a lag (lerp 0.15) |
| Grow on hover | Cursor ring | Scales 1 → 3 over links and buttons |
| Blend-mode cursor | Cursor | `mix-blend-mode: difference` inverts colors beneath |
| Spotlight | Section background | Radial gradient follows the mouse |
| Trail | Cursor | Fading dots follow the path |
| Image hover reveal | List item | A preview image follows the cursor over list rows |

```javascript
let x = 0, y = 0, cx = 0, cy = 0;
addEventListener('mousemove', e => { x = e.clientX; y = e.clientY; });
(function loop() {
  cx += (x - cx) * 0.15; cy += (y - cy) * 0.15;
  cursor.style.transform = `translate(${cx}px, ${cy}px)`;
  requestAnimationFrame(loop);
})();
```

## 11. Loaders & Skeletons

| Effect | Target | Movement / Timing |
| --- | --- | --- |
| Spinner | Circle border | Rotates 360°, 800 ms linear infinite |
| Three bouncing dots | Dots | translateY with 150 ms stagger |
| Progress bar | Top bar | Width grows, ease-out |
| Skeleton shimmer | Placeholder blocks | Light gradient sweeps across, 1.5 s |
| Pulse | Placeholder / avatar | Opacity 1 ↔ 0.5, 1.5 s |
| SVG line draw | Logo | `stroke-dashoffset` goes to 0, 2 s |

```css
.skeleton { background: linear-gradient(90deg,#eee 25%,#f8f8f8 50%,#eee 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
@keyframes shimmer { to { background-position: -200% 0; } }

.draw path { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: draw 2s ease forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }
```

## 12. Micro-Interactions

- **Button ripple (click):** a circle expands from the click point and fades, 600 ms.
- **Toggle switch:** knob slides with back easing, track color fades, 250 ms.
- **Checkbox tick:** SVG checkmark draws with `stroke-dashoffset`, 300 ms.
- **Like / heart pop:** scale 1 → 1.4 → 1 with a burst of small particles, 400 ms.
- **Input focus:** label floats up and shrinks, border color animates, 200 ms.
- **Form error shake:** translateX ±8 px, 3 repeats, 400 ms.
- **Success confetti:** particles burst from the button after submit.
- **Add-to-cart fly:** product thumbnail curves to the cart icon, cart badge bounces.
- **Tooltip pop:** scale 0.9 → 1 with fade, 150 ms.
- **Copy button:** icon swaps to a check with a quick flip, 200 ms.

```css
@keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
.error { animation: shake 400ms; }

.field input:focus + label, .field input:not(:placeholder-shown) + label { transform: translateY(-1.4rem) scale(.85); color: #6c5ce7; }
.field label { transition: transform 200ms var(--ease-out), color 200ms; }
```

## 13. Modals, Accordions, Tabs, Carousels

| Component | Effect | Timing |
| --- | --- | --- |
| Modal | Backdrop fades in, dialog scales 0.95 → 1 and rises 20 px | 300 ms |
| Bottom sheet (mobile) | Slides up from bottom, drag to dismiss | 350 ms |
| Accordion | Height animates 0 → auto, chevron rotates 180° | 300 ms |
| Tabs | Content cross-fades, indicator glides | 250–350 ms |
| Carousel | Slide, fade or coverflow, with autoplay every 4–6 s | 600 ms |
| Toast notification | Slides in from the top-right, auto-hides with a shrinking progress bar | 300 ms in, 4 s stay |
| Tooltip / popover | Fade + small scale from the trigger point | 150 ms |

```css
dialog[open] { animation: modalIn 300ms var(--ease-out); }
dialog::backdrop { animation: fadeIn 300ms; background: rgba(0,0,0,.5); }
@keyframes modalIn { from { opacity: 0; transform: translateY(20px) scale(.95); } }

.acc-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms var(--ease-out); }
.acc.open .acc-body { grid-template-rows: 1fr; }
.acc-body > div { overflow: hidden; }
```

## 14. Advanced & “Wow” Effects

| Effect | Target | Description |
| --- | --- | --- |
| 3D flip card | Card | rotateY(180°) on hover, front and back faces with `backface-visibility: hidden`, 600 ms |
| 3D scene / product viewer | Canvas | Three.js model that rotates and reacts to scroll or mouse |
| Lottie animation | Illustration / icon | Vector animation exported from After Effects, plays on scroll or hover |
| Scroll-scrubbed video | Hero video | Video frame tied to scroll position |
| Image distortion / ripple | Image | WebGL shader warps the image around the cursor |
| Liquid / morphing blob | SVG shape | Path morphs between shapes, 4–6 s loop |
| Text mask over video | Headline | Video visible only through big letters (`background-clip: text`) |
| Split-screen reveal | Two halves | Halves slide apart to reveal content |
| Draggable elements | Cards, sliders | Drag with inertia and spring snap-back |
| Infinite horizontal gallery | Image rows | Rows move in opposite directions, speed reacts to scroll |
| Sticky storytelling | Section | Content pins while visuals change step by step |
| Confetti / fireworks | Page | Celebration burst on key actions |

```css
.flip { perspective: 1000px; }
.flip-inner { transition: transform 600ms var(--ease-in-out); transform-style: preserve-3d; }
.flip:hover .flip-inner { transform: rotateY(180deg); }
.flip-back, .flip-front { backface-visibility: hidden; }
.flip-back { transform: rotateY(180deg); }
```

## 15. Ready-to-Use Combinations (Recipes)

### Recipe A: Modern SaaS landing page

1. Navbar: slides down on load (500 ms), shrinks and blurs on scroll.
2. Hero headline: word-split reveal, 100 ms stagger.
3. Hero subtitle: fade up with 400 ms delay.
4. CTA button: back-ease pop with 700 ms delay, hover lift + glow.
5. Background: slow floating blobs (16 s loop).
6. Features: stagger scroll reveal (100 ms).
7. Stats: counter animation on scroll.
8. Pricing cards: lift on hover, highlighted plan has a glowing gradient border.

### Recipe B: Portfolio / agency site

1. Preloader with counter, then curtain wipe.
2. Custom cursor that grows on links and shows “View” on images.
3. Large text marquee between sections.
4. Project list with image-follow-cursor preview.
5. Horizontal scroll gallery.
6. View Transitions: thumbnail morphs into the project hero.

### Recipe C: E-commerce store

1. Product cards: image zoom + quick-add button slides up on hover.
2. Add-to-cart fly animation and cart badge bounce.
3. Slide-in cart drawer (350 ms).
4. Skeleton shimmer while products load.
5. Sticky add-to-cart bar after scrolling past the main button.
6. Toast confirmation.

### Recipe D: Gaming / tech / futuristic

1. Dark theme with neon glow borders (rotating conic gradient).
2. Text scramble on headings.
3. Particle network background reacting to the mouse.
4. Glitch effect on hover.
5. 3D tilt cards and scanline overlay.

## 16. Libraries & Tools

| Tool | Best for |
| --- | --- |
| **CSS transitions / keyframes** | Simple hover, entrances, loops (no dependency) |
| **GSAP + ScrollTrigger** | Professional timelines, pinning, scrubbing, text splitting |
| **Framer Motion** | React apps: layout animations, gestures, springs |
| **Motion One / WAAPI** | Lightweight native animations |
| **AOS (Animate On Scroll)** | Quick scroll reveals with data attributes |
| **Lenis / Locomotive** | Smooth (inertia) scrolling |
| **Lottie** | After Effects animations on the web |
| **Three.js / React Three Fiber** | 3D scenes and product viewers |
| **Anime.js** | Simple JS timelines and SVG animation |
| **tsParticles** | Particle backgrounds |
| **Swiper** | Touch carousels with many transition styles |
| **Animate.css** | Ready-made class-based effects |

### GSAP timeline example

```javascript
gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } })
  .from('.nav', { y: -60, opacity: 0 })
  .from('.hero h1 span', { y: 80, opacity: 0, stagger: 0.08 }, '-=0.3')
  .from('.hero p', { y: 30, opacity: 0 }, '-=0.4')
  .from('.hero .btn', { scale: 0.8, opacity: 0, ease: 'back.out(1.7)' }, '-=0.3');
```

## 17. Performance Rules

1. **Animate only `transform` and `opacity`.** They run on the GPU. Avoid animating `width`, `height`, `top`, `left`, `margin` when possible.
2. Use `will-change: transform` only on elements that are about to animate, and remove it afterwards.
3. Use `IntersectionObserver` instead of scroll listeners; add `{ passive: true }` to the ones you keep.
4. Use `requestAnimationFrame` for JS-driven motion.
5. Limit heavy `filter: blur()` and `backdrop-filter` areas, especially on mobile.
6. Keep entrance animations under about 1 s so users never wait for content.
7. Pause off-screen loops and videos.
8. Test on a mid-range phone, not only on your laptop.

## 18. Accessibility Rules

Respect users who get motion sick or dizzy from animation:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

- Never flash content more than 3 times per second.
- Keep important content readable without animation.
- Give auto-playing loops and carousels a pause button.
- Make sure hover effects also work on keyboard focus (`:focus-visible`).

## 19. Design Principles for “Cool” Motion

- **Purpose:** every animation should guide attention, give feedback, or add personality.
- **Consistency:** reuse the same easing and duration tokens across the site.
- **Hierarchy:** the most important element moves first and most boldly; secondary items follow.
- **Subtlety:** small distances (20–40 px) and short times look more premium than huge, slow movements.
- **Natural physics:** use ease-out for arrivals, ease-in for exits, overshoot for playful UI.
- **Choreography:** stagger related items by 60–120 ms to create flow.
- **Restraint:** pick two or three signature effects per page instead of animating everything.

## 20. Quick Picker: Which Effect for Which Goal?

| Goal | Best effects |
| --- | --- |
| Strong first impression | Hero word reveal, blur-in, animated gradient, preloader |
| Guide to the button | Pulse glow, magnetic button, sweep fill |
| Make content feel alive | Scroll reveal, parallax, floating blobs, marquee |
| Show quality / premium | Smooth scroll, subtle tilt, glassmorphism, view transitions |
| Build trust | Counters, logo marquee, testimonial carousel |
| Reduce waiting frustration | Skeleton shimmer, progress bars, optimistic UI |
| Delight users | Confetti, heart pop, ripple, cursor effects |
| Show a product | 3D viewer, scroll-scrubbed video, image zoom |

# Part 2: Extended Effects Library

This part adds many more production-quality effects. Every item keeps the same format: **target, movement, timing, trigger, code**. All snippets use the CSS variables from Section 2 (`--ease-out`, `--ease-back`, `--ease-in-out`), so paste those in first.

## 21. More Entrance Animations

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Bounce in | Badges, alerts, icons | Drops in, overshoots, settles | 700 ms, back easing |
| Flip in X | Cards, stats | rotateX(-90deg) to 0 with perspective | 600 ms |
| Flip in Y | Images, panels | rotateY(90deg) to 0 | 600 ms |
| Skew slide | Banners, section titles | translateX(-100px) + skewX(20deg) to 0 | 700 ms |
| Elastic drop | Logos, hero objects | Falls from above with a spring | 900 ms |
| Roll in | Icons, avatars | translateX + rotate(-120deg) to 0 | 800 ms |
| Light-speed in | Hero text | Slides in skewed and straightens | 700 ms |
| Circle reveal | Hero section | clip-path circle grows from the center | 1000 ms |
| Line mask reveal | Headlines | Each line slides up from behind an overflow mask | 800 ms, 120 ms stagger |
| Diagonal wipe | Images | Polygon clip-path sweeps diagonally | 900 ms |

```css
@keyframes bounceIn {
  0%   { opacity: 0; transform: scale(.3); }
  50%  { opacity: 1; transform: scale(1.08); }
  70%  { transform: scale(.95); }
  100% { transform: scale(1); }
}
.bounce-in { animation: bounceIn 700ms var(--ease-out) both; }

@keyframes flipInX {
  from { opacity: 0; transform: perspective(600px) rotateX(-90deg); }
  to   { opacity: 1; transform: perspective(600px) rotateX(0); }
}
@keyframes flipInY {
  from { opacity: 0; transform: perspective(600px) rotateY(90deg); }
  to   { opacity: 1; transform: perspective(600px) rotateY(0); }
}

@keyframes skewSlide {
  from { opacity: 0; transform: translateX(-100px) skewX(20deg); }
  to   { opacity: 1; transform: none; }
}

@keyframes rollIn {
  from { opacity: 0; transform: translateX(-100%) rotate(-120deg); }
  to   { opacity: 1; transform: none; }
}

@keyframes circleReveal {
  from { clip-path: circle(0% at 50% 50%); }
  to   { clip-path: circle(75% at 50% 50%); }
}
.hero-reveal { animation: circleReveal 1000ms var(--ease-in-out) both; }

@keyframes diagWipe {
  from { clip-path: polygon(0 0, 0 0, 0 100%, 0 100%); }
  to   { clip-path: polygon(0 0, 120% 0, 100% 100%, 0 100%); }
}

/* Line mask reveal: wrap each line in .line > span */
.line { overflow: hidden; display: block; }
.line > span { display: block; transform: translateY(110%); animation: lineUp 800ms var(--ease-out) forwards; }
.line:nth-child(2) > span { animation-delay: 120ms; }
.line:nth-child(3) > span { animation-delay: 240ms; }
@keyframes lineUp { to { transform: translateY(0); } }
```

## 22. Attention Seekers (Draw the Eye)

Use these sparingly on one or two key elements, such as a CTA button, a new badge or a notification.

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Pulse | CTA button | Scale 1 to 1.06 to 1 | 1.5 s infinite |
| Heartbeat | Like icon, alerts | Double quick pulse then rest | 1.3 s infinite |
| Ping ring | Notification dot, live badge | Ring expands and fades | 1.5 s infinite |
| Glow pulse | Neon buttons | Box-shadow breathes | 2 s infinite |
| Wobble | Icons, cart | Side-to-side tilt with translate | 800 ms |
| Jello | Buttons on click | Squash and stretch | 900 ms |
| Rubber band | Badges | Horizontal stretch then snap back | 900 ms |
| Tada | Success icons | Scale and wiggle | 900 ms |
| Swing | Sale tags | Pendulum rotation from the top | 1 s |
| Float | Hero objects | Gentle up-down | 4 s ease-in-out infinite |

```css
@keyframes pulse { 50% { transform: scale(1.06); } }
.pulse { animation: pulse 1.5s ease-in-out infinite; }

@keyframes heartbeat {
  0%,100% { transform: scale(1); }
  14% { transform: scale(1.25); }
  28% { transform: scale(1); }
  42% { transform: scale(1.25); }
  70% { transform: scale(1); }
}

.ping { position: relative; }
.ping::after { content: ''; position: absolute; inset: 0; border-radius: 50%;
  border: 2px solid currentColor; animation: ping 1.5s cubic-bezier(0,0,.2,1) infinite; }
@keyframes ping { 75%,100% { transform: scale(2.2); opacity: 0; } }

@keyframes glowPulse {
  0%,100% { box-shadow: 0 0 8px rgba(108,92,231,.5); }
  50%     { box-shadow: 0 0 28px rgba(108,92,231,.95); }
}

@keyframes wobble {
  0%,100% { transform: none; }
  15% { transform: translateX(-12%) rotate(-5deg); }
  30% { transform: translateX(10%) rotate(3deg); }
  45% { transform: translateX(-8%) rotate(-3deg); }
  60% { transform: translateX(5%) rotate(2deg); }
  75% { transform: translateX(-3%) rotate(-1deg); }
}

@keyframes jello {
  0%,100% { transform: none; }
  30% { transform: scale(1.25, .75); }
  40% { transform: scale(.75, 1.25); }
  50% { transform: scale(1.15, .85); }
  65% { transform: scale(.95, 1.05); }
  75% { transform: scale(1.05, .95); }
}

@keyframes tada {
  0%,100% { transform: scale(1); }
  10%,20% { transform: scale(.9) rotate(-3deg); }
  30%,50%,70%,90% { transform: scale(1.1) rotate(3deg); }
  40%,60%,80% { transform: scale(1.1) rotate(-3deg); }
}

@keyframes swing {
  20% { transform: rotate(15deg); }
  40% { transform: rotate(-10deg); }
  60% { transform: rotate(5deg); }
  80% { transform: rotate(-5deg); }
  100% { transform: rotate(0); }
}
.swing { transform-origin: top center; animation: swing 1s; }

@keyframes floaty { 50% { transform: translateY(-14px); } }
.floaty { animation: floaty 4s ease-in-out infinite; }
```

## 23. Exit Animations

Most sites forget exits. Good exits make removal feel smooth (closing modals, deleting cards, dismissing toasts).

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Fade out | Anything | Opacity 1 to 0 | 250 ms, ease-in |
| Slide out | Toasts, drawers | translateX(100%) and fade | 300 ms |
| Scale out | Modals, popovers | scale 1 to 0.9 and fade | 200 ms |
| Collapse | List rows, alerts | Height and padding shrink to 0 | 300 ms |
| Dissolve blur | Hero images on scroll | Blur and opacity increase | scroll-linked |
| Fly away | Deleted cards | Rotates and flies off-screen | 500 ms |

```css
.leaving { animation: exitOut 250ms cubic-bezier(.7,0,.84,0) forwards; }
@keyframes exitOut { to { opacity: 0; transform: scale(.92) translateY(10px); } }

.collapse { display: grid; grid-template-rows: 1fr; transition: grid-template-rows 300ms var(--ease-in-out), opacity 300ms; }
.collapse.closed { grid-template-rows: 0fr; opacity: 0; }
.collapse > div { overflow: hidden; }

@keyframes flyAway { to { transform: translate(120%, -40%) rotate(25deg); opacity: 0; } }
```

```javascript
// Remove an element AFTER its exit animation ends
function removeWithAnimation(el) {
  el.classList.add('leaving');
  el.addEventListener('animationend', () => el.remove(), { once: true });
}
```

## 24. More Hover Effects

### 24.1 Shine Sweep (glossy light passes over a button or card)

- **Target:** Buttons, product cards, pricing badges
- **Movement:** A diagonal white streak crosses the element
- **Duration:** 700 ms

```css
.shine { position: relative; overflow: hidden; }
.shine::after { content: ''; position: absolute; top: 0; left: -75%; width: 50%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,.5), transparent);
  transform: skewX(-20deg); }
.shine:hover::after { left: 130%; transition: left 700ms var(--ease-out); }
```

### 24.2 Border Draw

- **Target:** Outline buttons, cards
- **Movement:** Four borders draw themselves around the element
- **Duration:** 400 ms

```css
.border-draw { position: relative; }
.border-draw::before, .border-draw::after { content: ''; position: absolute; inset: 0;
  border: 2px solid transparent; box-sizing: border-box; }
.border-draw::before { border-top-color: #6c5ce7; border-right-color: #6c5ce7; width: 0; height: 0; transition: width 200ms, height 200ms 200ms; }
.border-draw::after { border-bottom-color: #6c5ce7; border-left-color: #6c5ce7; width: 0; height: 0; right: 0; left: auto; bottom: 0; top: auto; transition: width 200ms 400ms, height 200ms 600ms; }
.border-draw:hover::before, .border-draw:hover::after { width: 100%; height: 100%; }
```

### 24.3 Text Roll (label rolls up to reveal a second label)

- **Target:** Nav links, buttons
- **Movement:** Text slides up and a duplicate slides in from below
- **Duration:** 350 ms

```css
.roll { display: inline-block; overflow: hidden; height: 1.2em; line-height: 1.2em; }
.roll span { display: block; transition: transform 350ms var(--ease-out); }
.roll:hover span { transform: translateY(-100%); }
/* HTML: <a class='roll'><span>Home<br>Home</span></a> */
```

### 24.4 Arrow Slide Button

- **Target:** CTA with arrow icon
- **Movement:** Arrow moves right 6 px
- **Duration:** 250 ms

```css
.btn-arrow .arrow { transition: transform 250ms var(--ease-out); }
.btn-arrow:hover .arrow { transform: translateX(6px); }
```

### 24.5 Grayscale to Color

- **Target:** Logos, team photos, gallery
- **Movement:** Desaturated image becomes full color and zooms slightly
- **Duration:** 500 ms

```css
.gray-img { filter: grayscale(1); transition: filter 500ms, transform 500ms var(--ease-out); }
.gray-img:hover { filter: grayscale(0); transform: scale(1.04); }
```

### 24.6 Spotlight Card (light follows the mouse inside the card)

- **Target:** Feature cards, pricing cards
- **Movement:** A radial glow tracks the cursor
- **Timing:** Real time

```css
.spot { position: relative; background: #111; border-radius: 16px; overflow: hidden; }
.spot::before { content: ''; position: absolute; inset: 0;
  background: radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(108,92,231,.35), transparent 60%);
  opacity: 0; transition: opacity 300ms; }
.spot:hover::before { opacity: 1; }
```

```javascript
document.querySelectorAll('.spot').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    card.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
});
```

### 24.7 Glare Tilt (3D tilt with a light reflection)

- **Target:** Product cards, ID-style cards, trading cards
- **Movement:** Card tilts and a white gloss follows the mouse
- **Tip:** Combine the Tilt code in Section 5.7 with the Spotlight code above using a white radial gradient.

### 24.8 Dim Siblings (focus one item)

- **Target:** Lists, card grids, nav items
- **Movement:** Other items fade to 40% while one is hovered
- **Duration:** 250 ms

```css
.grid:hover .item { opacity: .4; transition: opacity 250ms; }
.grid .item:hover { opacity: 1; }
```

### 24.9 Expanding Circle Fill

- **Target:** Round icon buttons, social icons
- **Movement:** A circle grows from the center to fill the button
- **Duration:** 350 ms

```css
.icon-btn { position: relative; overflow: hidden; border-radius: 50%; z-index: 0; }
.icon-btn::before { content: ''; position: absolute; inset: 0; background: #6c5ce7; border-radius: 50%;
  transform: scale(0); transition: transform 350ms var(--ease-out); z-index: -1; }
.icon-btn:hover::before { transform: scale(1.1); }
.icon-btn:hover { color: #fff; }
```

### 24.10 Press-Down 3D Button

- **Target:** Game-style or playful buttons
- **Movement:** Button sinks into its shadow when clicked
- **Duration:** 100 ms

```css
.btn-3d { box-shadow: 0 6px 0 #4a3fb0; transition: transform 100ms, box-shadow 100ms; }
.btn-3d:active { transform: translateY(5px); box-shadow: 0 1px 0 #4a3fb0; }
```

### 24.11 Image Reveal Overlay (caption panel)

- **Target:** Portfolio and blog cards
- **Movement:** Dark gradient fades in, title slides up, a small arrow fades in
- **Timing:** 350 ms, 60 ms stagger between title and button

### 24.12 Liquid Fill Button

- **Target:** Hero CTA
- **Movement:** A wavy liquid rises from the bottom (SVG wave or oversized rounded shape moves up on hover)
- **Duration:** 600 ms

## 25. More Scroll Effects

### 25.1 Text Fill on Scroll

- **Target:** Large paragraph statement
- **Movement:** Text changes from gray to white as you scroll

```css
.fill-text { background: linear-gradient(90deg, #fff 50%, #555 50%); background-size: 200% 100%; background-position: 100% 0;
  -webkit-background-clip: text; color: transparent; animation: fillText linear both; animation-timeline: view(); animation-range: entry 20% cover 60%; }
@keyframes fillText { to { background-position: 0 0; } }
```

### 25.2 Hero Scale-Down on Scroll

- **Target:** Hero image or video
- **Movement:** Shrinks, gains rounded corners and darkens as the next section arrives

```css
.hero-media { animation: heroShrink linear both; animation-timeline: scroll(root); animation-range: 0 80vh; }
@keyframes heroShrink { to { transform: scale(.85); border-radius: 32px; filter: brightness(.6); } }
```

### 25.3 Pinned Zoom (image fills the screen)

- **Target:** Full-width image inside a tall wrapper
- **Movement:** The image pins and scales up while you scroll
- **Tip:** GSAP ScrollTrigger with `pin: true, scrub: true`

### 25.4 Inner Image Parallax

- **Target:** Images inside fixed frames
- **Movement:** The picture moves slower than its frame, creating depth

```css
.frame { overflow: hidden; }
.frame img { height: 120%; width: 100%; object-fit: cover; animation: innerPar linear both; animation-timeline: view(); }
@keyframes innerPar { from { transform: translateY(-10%); } to { transform: translateY(10%); } }
```

### 25.5 Section Background Color Change

- **Target:** Page background
- **Movement:** Body color transitions as each section reaches the center

```javascript
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) document.body.style.background = e.target.dataset.bg; });
}, { threshold: 0.5 });
document.querySelectorAll('[data-bg]').forEach(s => obs.observe(s));
/* body { transition: background 600ms; } */
```

### 25.6 SVG Path Draw on Scroll

- **Target:** Roadmap line, timeline, signature, decorative curves
- **Movement:** The line draws itself as you scroll down

```javascript
const path = document.querySelector('.scroll-path');
const len = path.getTotalLength();
path.style.strokeDasharray = len;
path.style.strokeDashoffset = len;
addEventListener('scroll', () => {
  const p = scrollY / (document.body.scrollHeight - innerHeight);
  path.style.strokeDashoffset = len * (1 - p);
}, { passive: true });
```

### 25.7 Velocity Marquee

- **Target:** Big text or logo rows
- **Movement:** Marquee speeds up and reverses based on scroll speed (GSAP or Lenis velocity)

### 25.8 Circular Scroll Progress + Back-to-Top

- **Target:** Floating button (bottom-right)
- **Movement:** Ring fills as the page scrolls, button fades in after 300 px
- **Timing:** 300 ms fade

### 25.9 Cards from Different Directions

- **Target:** Three-column feature grid
- **Movement:** Left card slides from left, middle from below, right from right
- **Stagger:** 150 ms

### 25.10 Sticky Section Swap (storytelling)

- **Target:** Left column text steps, right column visual that stays pinned
- **Movement:** Visual cross-fades as each text step enters

### 25.11 Scroll-Linked Rotation

- **Target:** Logo, gear, circular badge
- **Movement:** Rotates in proportion to scroll

```css
.spin-scroll { animation: rotateScroll linear both; animation-timeline: scroll(root); }
@keyframes rotateScroll { to { transform: rotate(360deg); } }
```

## 26. More Text Effects

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Wave letters | Hero word | Each letter moves up and down in sequence | 1.2 s loop, 60 ms stagger |
| Neon flicker | Sign-style heading | Glow flickers irregularly | 2 s loop |
| Outline to fill | Giant headline | Stroke text fills with color on hover/scroll | 400 ms |
| Blur-in letters | Subheading | Letters sharpen one by one | 40 ms stagger |
| Glitch | Gaming / tech titles | Offset red and blue copies jitter | 300 ms bursts |
| Counter odometer | Prices, stats | Digits roll vertically like a slot | 1.2 s |
| Text spotlight | Dark hero | Text only visible near the cursor | Real time |
| Strike-through draw | Old prices | Line draws across the text | 400 ms |
| Text on a path | Badges, logos | Text moves along a curved SVG path | 10 s loop |
| Cycling languages | Greeting | Hello, Hola, Namaste... fade-swap | 2 s each |

```css
/* Wave letters: wrap each letter in <span style='--i:0'>, --i increases */
.wave span { display: inline-block; animation: wave 1.2s ease-in-out infinite; animation-delay: calc(var(--i) * 60ms); }
@keyframes wave { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }

/* Neon flicker */
.neon { color: #fff; text-shadow: 0 0 7px #fff, 0 0 21px #0ff, 0 0 42px #0ff, 0 0 82px #0ff; animation: flicker 2s infinite; }
@keyframes flicker { 0%,19%,21%,23%,25%,54%,56%,100% { opacity: 1; } 20%,24%,55% { opacity: .4; } }

/* Outline to fill */
.outline { color: transparent; -webkit-text-stroke: 2px #fff; transition: color 400ms; }
.outline:hover { color: #fff; }

/* Glitch */
.glitch { position: relative; }
.glitch::before, .glitch::after { content: attr(data-text); position: absolute; inset: 0; }
.glitch::before { color: #f0f; transform: translate(2px, -2px); clip-path: inset(0 0 60% 0); animation: glitch 1.2s infinite steps(2); }
.glitch::after  { color: #0ff; transform: translate(-2px, 2px); clip-path: inset(60% 0 0 0); animation: glitch 1.2s infinite steps(2) reverse; }
@keyframes glitch { 0%,90%,100% { transform: translate(0); } 92% { transform: translate(-4px, 2px); } 96% { transform: translate(4px, -2px); } }

/* Strike-through draw */
.strike { background: linear-gradient(currentColor, currentColor) no-repeat 0 55% / 0% 2px; transition: background-size 400ms var(--ease-out); }
.strike.on { background-size: 100% 2px; }
```

```javascript
// Split any text into letter spans for stagger effects
function splitLetters(el) {
  el.innerHTML = [...el.textContent].map((ch, i) =>
    `<span style='--i:${i}'>${ch === ' ' ? '&nbsp;' : ch}</span>`).join('');
}

// Text scramble
function scramble(el, final, speed = 30) {
  const chars = '!<>-_/[]{}=+*^?#';
  let frame = 0;
  const timer = setInterval(() => {
    el.textContent = [...final].map((c, i) => i < frame / 3 ? c : chars[Math.floor(Math.random() * chars.length)]).join('');
    if (++frame > final.length * 3) clearInterval(timer);
  }, speed);
}
```

## 27. Cards, Galleries & Image Effects

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Expanding gallery panels | Row of images | Hovered panel grows (flex 1 to 4), others shrink | 500 ms |
| Lightbox zoom | Thumbnails | Image scales from thumbnail position to full screen | 400 ms (View Transitions) |
| Before / after slider | Image comparison | Draggable divider reveals second image | Real time |
| Coverflow carousel | Slider | Center card large, side cards rotated in 3D | 600 ms |
| Stacked deck | Testimonials | Cards stack; top card swipes away | 500 ms |
| Masonry fade-in | Photo grid | Items rise in a staggered wave | 80 ms stagger |
| Bento grid hover | Dashboard-style tiles | Hovered tile scales up slightly, neighbors dim | 300 ms |
| Polaroid scatter | Photo section | Photos start scattered, snap into rows on scroll | 800 ms |
| Image hover distortion | Hero or gallery | WebGL ripple or displacement map follows mouse | Real time |
| Accordion cards | Services | Card expands to show details and an image | 400 ms |

```css
/* Expanding gallery panels */
.panels { display: flex; gap: 10px; height: 400px; }
.panels .panel { flex: 1; overflow: hidden; border-radius: 16px; transition: flex 500ms var(--ease-out); }
.panels .panel:hover { flex: 4; }
.panels img { width: 100%; height: 100%; object-fit: cover; }

/* Bento hover */
.bento:hover .tile { opacity: .6; transform: scale(.98); }
.bento .tile { transition: transform 300ms var(--ease-out), opacity 300ms; }
.bento .tile:hover { opacity: 1; transform: scale(1.03); }

/* Before / after slider (range input drives --pos) */
.compare { position: relative; }
.compare .top { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos, 50%)) 0 0); }
```

```javascript
// Before/after slider
const cmp = document.querySelector('.compare');
document.querySelector('.compare input').addEventListener('input', e => cmp.style.setProperty('--pos', e.target.value + '%'));
```

## 28. Forms & Input Effects

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Floating label | Text inputs | Label moves up and shrinks on focus or when filled | 200 ms |
| Underline grow | Inputs | Bottom line grows from the center | 300 ms |
| Search expand | Search icon | Icon expands into a full input field | 400 ms |
| Password eye toggle | Password field | Eye icon swaps with a quick flip | 200 ms |
| OTP digit pop | Verification boxes | Each box scales up when filled, focus jumps to next | 150 ms |
| Range slider fill | Sliders | Track fills with color as the thumb moves | Real time |
| Stepper progress | Multi-step forms | Progress line grows and step circle gets a check | 400 ms |
| Inline validation | Fields | Green check draws, or red field shakes with message sliding down | 300 ms |
| Submit loading | Submit button | Text fades, spinner appears, then morphs into a check | 600 ms |
| Autocomplete dropdown | Search suggestions | Items fade in with 40 ms stagger | 200 ms |

```css
/* Underline grow from center */
.field { position: relative; }
.field::after { content: ''; position: absolute; left: 50%; bottom: 0; width: 0; height: 2px; background: #6c5ce7; transition: width 300ms var(--ease-out), left 300ms var(--ease-out); }
.field:focus-within::after { width: 100%; left: 0; }

/* Range slider fill */
input[type=range] { --p: 50%; -webkit-appearance: none; height: 6px; border-radius: 3px;
  background: linear-gradient(90deg, #6c5ce7 var(--p), #ddd var(--p)); }

/* Submit button loading state */
.submit { position: relative; }
.submit.loading span { opacity: 0; }
.submit.loading::after { content: ''; position: absolute; inset: 0; margin: auto; width: 18px; height: 18px;
  border: 2px solid #fff; border-top-color: transparent; border-radius: 50%; animation: spin .8s linear infinite; }
@keyframes spin { to { transform: rotate(360deg); } }
```

## 29. Feedback & Notification Effects

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Toast slide-in | Corner message | Slides in, stays 4 s, progress bar shrinks, slides out | 300 ms in/out |
| Badge bounce | Cart or bell count | Pops when the number changes | 400 ms |
| Success check draw | Order complete | Circle draws, then the tick draws | 700 ms total |
| Confetti burst | Page | Particles fly out from a point and fall | 2.5 s |
| Progress circle | Upload, skill levels | SVG ring fills to a percentage | 1 s ease-out |
| Bell ring | Notification icon | Swings like a bell | 700 ms |
| Snackbar with undo | Delete actions | Slides up from the bottom, 5 s countdown | 300 ms |
| Live dot | Online status | Dot with expanding ring | 1.5 s infinite |

```css
/* SVG success check */
.check circle { stroke-dasharray: 166; stroke-dashoffset: 166; animation: draw 600ms ease forwards; }
.check path  { stroke-dasharray: 48; stroke-dashoffset: 48; animation: draw 300ms 500ms ease forwards; }
@keyframes draw { to { stroke-dashoffset: 0; } }

/* Circular progress ring (r = 45, circumference = 283) */
.ring-fg { stroke-dasharray: 283; stroke-dashoffset: 283; animation: ring 1s var(--ease-out) forwards; }
@keyframes ring { to { stroke-dashoffset: calc(283 - (283 * var(--pct)) / 100); } }

/* Toast */
.toast { animation: toastIn 300ms var(--ease-out), toastOut 300ms 3.7s forwards; }
@keyframes toastIn  { from { transform: translateX(120%); opacity: 0; } }
@keyframes toastOut { to   { transform: translateX(120%); opacity: 0; } }
```

## 30. SVG Animations

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Line drawing | Logos, icons, illustrations | `stroke-dashoffset` animates to 0 | 2 s |
| Path morph | Blob shapes, icon swaps (play to pause) | `d` attribute interpolates between two paths | 600 ms |
| Animated gradient stroke | Borders, charts | Gradient stops move | 3 s loop |
| Wavy underline | Headings | Sine wave scrolls horizontally | 2 s linear loop |
| Water wave | Section dividers | Layered waves move at different speeds | 8–12 s loops |
| Animated chart | Bar, line, donut | Bars grow, lines draw, slices sweep | 1 s, 100 ms stagger |
| Motion along a path | Plane, car, dot | `offset-path` moves object along a curve | 6 s |
| Filter distortion | Text or image | `feTurbulence` + displacement for a shimmer or liquid look | 4 s loop |

```css
/* Move any element along a curved path */
.plane { offset-path: path('M0,100 C150,0 300,200 450,100'); animation: fly 6s linear infinite; }
@keyframes fly { from { offset-distance: 0%; } to { offset-distance: 100%; } }

/* Wave divider layers */
.wave-layer { animation: waveMove 10s linear infinite; }
.wave-layer.two { animation-duration: 14s; animation-direction: reverse; opacity: .6; }
@keyframes waveMove { to { transform: translateX(-50%); } }

/* Bar chart grow */
.bar { transform-origin: bottom; transform: scaleY(0); animation: grow 800ms var(--ease-out) forwards; }
.bar:nth-child(2) { animation-delay: 100ms; } .bar:nth-child(3) { animation-delay: 200ms; }
@keyframes grow { to { transform: scaleY(1); } }
```

## 31. More Background Effects

| Effect | Description | Timing |
| --- | --- | --- |
| Starfield | Dots of different sizes twinkle and drift up (box-shadow layers or canvas) | 50–100 s loop |
| Perspective grid | Retro synthwave floor grid scrolls toward the viewer | 3 s linear loop |
| Bubbles | Circles rise, wobble sideways and fade | 8–15 s, random delays |
| Snow / rain | Particles fall with random size and speed | 5–10 s loops |
| Mesh gradient | 4–5 radial gradients move independently, blurred | 20 s loops |
| Conic spin | Large rotating conic gradient behind a blurred glass layer | 20 s linear |
| Animated dots grid | Dot pattern with a wave of scale/opacity radiating from the center | 3 s |
| Cursor glow | Large soft gradient follows the mouse | Real time (lerp) |
| Moving stripes | Diagonal striped progress or hero accent | 1 s linear |
| Lava lamp | Gooey blobs merge using SVG `feGaussianBlur` + `feColorMatrix` | 10 s |

```css
/* Perspective grid floor */
.grid-floor { position: absolute; bottom: 0; width: 100%; height: 50%;
  background-image: linear-gradient(#0ff4 1px, transparent 1px), linear-gradient(90deg, #0ff4 1px, transparent 1px);
  background-size: 50px 50px; transform: perspective(300px) rotateX(60deg); transform-origin: bottom; animation: gridMove 3s linear infinite; }
@keyframes gridMove { to { background-position: 0 50px; } }

/* Bubbles */
.bubble { position: absolute; bottom: -40px; border-radius: 50%; background: rgba(255,255,255,.25); animation: rise 10s linear infinite; }
@keyframes rise { to { transform: translateY(-110vh) translateX(40px); opacity: 0; } }

/* Moving stripes */
.stripes { background: repeating-linear-gradient(45deg, #6c5ce7 0 20px, #5b4bd6 20px 40px); background-size: 56px 56px; animation: stripes 1s linear infinite; }
@keyframes stripes { to { background-position: 56px 0; } }

/* Conic spin backdrop */
.conic { position: absolute; inset: -50%; background: conic-gradient(from 0deg, #6c5ce7, #00cec9, #fd79a8, #6c5ce7); filter: blur(80px); animation: rot 20s linear infinite; }
@keyframes rot { to { transform: rotate(360deg); } }
```

## 32. More Loaders

| Loader | Look | Timing |
| --- | --- | --- |
| Orbit | A dot circles a center dot | 1.2 s linear |
| Equalizer bars | 4–5 bars scale up/down out of phase | 1 s, 100 ms stagger |
| Ripple | Two rings expand and fade | 1.2 s |
| Gradient ring | Conic-gradient ring spins | 1 s |
| Flip squares | Squares flip in a grid pattern | 1.5 s |
| Morphing shape | Square becomes circle becomes square while rotating | 2 s |
| Typing dots | Three dots fade in sequence (chat) | 1.2 s |
| Logo pulse | Brand logo breathes with a glow | 1.5 s |
| Striped progress bar | Moving diagonal stripes | 1 s |
| Page curtain loader | Percent counter, then panels slide away | 2–3 s |

```css
/* Equalizer bars */
.eq span { display: inline-block; width: 6px; height: 30px; background: #6c5ce7; margin: 0 2px; transform-origin: bottom; animation: eq 1s ease-in-out infinite; }
.eq span:nth-child(2) { animation-delay: .1s; } .eq span:nth-child(3) { animation-delay: .2s; } .eq span:nth-child(4) { animation-delay: .3s; }
@keyframes eq { 0%,100% { transform: scaleY(.3); } 50% { transform: scaleY(1); } }

/* Ripple loader */
.rip { position: relative; width: 60px; height: 60px; }
.rip div { position: absolute; inset: 0; border: 3px solid #6c5ce7; border-radius: 50%; animation: ripple 1.2s cubic-bezier(0,.2,.8,1) infinite; }
.rip div:nth-child(2) { animation-delay: -.6s; }
@keyframes ripple { from { transform: scale(0); opacity: 1; } to { transform: scale(1); opacity: 0; } }

/* Typing dots */
.typing span { display: inline-block; width: 8px; height: 8px; margin: 0 2px; border-radius: 50%; background: #999; animation: dots 1.2s infinite; }
.typing span:nth-child(2) { animation-delay: .2s; } .typing span:nth-child(3) { animation-delay: .4s; }
@keyframes dots { 0%,60%,100% { opacity: .3; transform: translateY(0); } 30% { opacity: 1; transform: translateY(-6px); } }

/* Gradient ring */
.ring-loader { width: 48px; height: 48px; border-radius: 50%; background: conic-gradient(from 0deg, transparent, #6c5ce7);
  -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 0); mask: radial-gradient(farthest-side, transparent calc(100% - 6px), #000 0); animation: spin 1s linear infinite; }
```

## 33. Layout & Shared-Element Transitions

These make a site feel like a native app: items glide to their new place instead of jumping.

| Effect | Target | Movement | Tool |
| --- | --- | --- | --- |
| FLIP technique | Any reordering list or grid | Element animates from old position to new | JS (First, Last, Invert, Play) |
| Shared element | Thumbnail to detail page | Image morphs into the hero | View Transitions API |
| Card to modal | Card grid | Card expands into a full dialog | View Transitions / Framer Motion `layoutId` |
| List reorder / filter | Portfolio filters | Items slide to new positions, hidden ones fade | FLIP / AutoAnimate |
| Tab content slide | Tabs | Direction-aware slide (left if going back) | CSS + class toggle |
| Add / remove item | Todo lists, carts | New item grows in, removed collapses | AutoAnimate |
| Drag and reorder | Kanban, playlists | Item lifts with shadow, others make space | dnd-kit / SortableJS |

```javascript
// FLIP in ~10 lines: animate any element from where it WAS to where it IS
function flip(el, changeFn) {
  const first = el.getBoundingClientRect();
  changeFn();                                   // move/resize/reorder
  const last = el.getBoundingClientRect();
  el.animate([
    { transform: `translate(${first.left - last.left}px, ${first.top - last.top}px) scale(${first.width / last.width}, ${first.height / last.height})` },
    { transform: 'none' }
  ], { duration: 400, easing: 'cubic-bezier(.16,1,.3,1)' });
}

// Zero-config list animation: npm i @formkit/auto-animate
autoAnimate(document.querySelector('.todo-list'));
```

```css
/* Shared element: give both pages the same name */
.thumb-img   { view-transition-name: hero-img; }
.detail-hero { view-transition-name: hero-img; }
::view-transition-group(hero-img) { animation-duration: 500ms; animation-timing-function: var(--ease-out); }
```

## 34. Mobile & Touch Interactions

| Effect | Target | Movement | Timing |
| --- | --- | --- | --- |
| Tap feedback | Buttons, list rows | Scale 0.96 and slight dim on press | 100 ms |
| Swipe card | Tinder-style cards | Follows finger, rotates, flies off on release | 300 ms |
| Pull to refresh | Feed top | Spinner follows pull, springs back | spring |
| Bottom sheet | Menus, filters | Slides up, drags with finger, snaps to heights | 350 ms |
| Swipe to delete | List rows | Row slides left to reveal red action | 250 ms |
| Long-press ripple | Context menu | Ring grows around finger, menu pops | 500 ms |
| Bottom tab bar | Navigation | Active icon rises and label fades in | 250 ms |
| Horizontal snap chips | Category filters | Scroll-snap with edge fade masks | native |
| Haptic-style bounce | Toggles, counters | Tiny overshoot on release | 200 ms |

```css
.tap { transition: transform 100ms, opacity 100ms; -webkit-tap-highlight-color: transparent; }
.tap:active { transform: scale(.96); opacity: .85; }

.chips { display: flex; gap: 8px; overflow-x: auto; scroll-snap-type: x mandatory;
  mask-image: linear-gradient(90deg, transparent, #000 24px, #000 calc(100% - 24px), transparent); }
.chips > * { scroll-snap-align: start; flex: none; }
```

## 35. Master Keyframes Library (Copy-Paste Starter File)

Save this as `animations.css`, then add classes like `anim-fade-up` and `delay-200` in your HTML.

```css
:root {
  --ease-out: cubic-bezier(.16,1,.3,1);
  --ease-in: cubic-bezier(.7,0,.84,0);
  --ease-in-out: cubic-bezier(.65,0,.35,1);
  --ease-back: cubic-bezier(.34,1.56,.64,1);
}

/* Base: all animations fill both ways */
[class*='anim-'] { animation-duration: 700ms; animation-timing-function: var(--ease-out); animation-fill-mode: both; }

/* Entrances */
.anim-fade-in    { animation-name: kfFadeIn; }
.anim-fade-up    { animation-name: kfFadeUp; }
.anim-fade-down  { animation-name: kfFadeDown; }
.anim-fade-left  { animation-name: kfFadeLeft; }
.anim-fade-right { animation-name: kfFadeRight; }
.anim-zoom-in    { animation-name: kfZoomIn; animation-timing-function: var(--ease-back); }
.anim-zoom-out   { animation-name: kfZoomOut; }
.anim-blur-in    { animation-name: kfBlurIn; }
.anim-flip-x     { animation-name: kfFlipX; }
.anim-flip-y     { animation-name: kfFlipY; }
.anim-bounce-in  { animation-name: kfBounceIn; }
.anim-rotate-in  { animation-name: kfRotateIn; }
.anim-wipe-right { animation-name: kfWipeRight; animation-timing-function: var(--ease-in-out); }

/* Loops */
.anim-pulse    { animation-name: kfPulse; animation-iteration-count: infinite; animation-duration: 1.5s; animation-timing-function: ease-in-out; }
.anim-float    { animation-name: kfFloat; animation-iteration-count: infinite; animation-duration: 4s; animation-timing-function: ease-in-out; }
.anim-spin     { animation-name: kfSpin; animation-iteration-count: infinite; animation-duration: 1s; animation-timing-function: linear; }
.anim-shake    { animation-name: kfShake; animation-duration: 400ms; }
.anim-wiggle   { animation-name: kfWiggle; animation-duration: 600ms; }
.anim-gradient { animation-name: kfGradient; animation-iteration-count: infinite; animation-duration: 12s; animation-timing-function: ease; background-size: 300% 300%; }

/* Delay & speed helpers */
.delay-100 { animation-delay: 100ms; } .delay-200 { animation-delay: 200ms; } .delay-300 { animation-delay: 300ms; }
.delay-500 { animation-delay: 500ms; } .delay-700 { animation-delay: 700ms; } .delay-1000 { animation-delay: 1s; }
.fast { animation-duration: 300ms; } .slow { animation-duration: 1.2s; }

@keyframes kfFadeIn    { from { opacity: 0; } }
@keyframes kfFadeUp    { from { opacity: 0; transform: translateY(30px); } }
@keyframes kfFadeDown  { from { opacity: 0; transform: translateY(-30px); } }
@keyframes kfFadeLeft  { from { opacity: 0; transform: translateX(-40px); } }
@keyframes kfFadeRight { from { opacity: 0; transform: translateX(40px); } }
@keyframes kfZoomIn    { from { opacity: 0; transform: scale(.8); } }
@keyframes kfZoomOut   { from { opacity: 0; transform: scale(1.2); } }
@keyframes kfBlurIn    { from { opacity: 0; filter: blur(16px); } }
@keyframes kfFlipX     { from { opacity: 0; transform: perspective(600px) rotateX(-90deg); } }
@keyframes kfFlipY     { from { opacity: 0; transform: perspective(600px) rotateY(90deg); } }
@keyframes kfBounceIn  { 0% { opacity: 0; transform: scale(.3); } 50% { opacity: 1; transform: scale(1.08); } 70% { transform: scale(.95); } 100% { transform: scale(1); } }
@keyframes kfRotateIn  { from { opacity: 0; transform: rotate(-15deg) scale(.8); } }
@keyframes kfWipeRight { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0); } }
@keyframes kfPulse     { 50% { transform: scale(1.06); } }
@keyframes kfFloat     { 50% { transform: translateY(-14px); } }
@keyframes kfSpin      { to { transform: rotate(360deg); } }
@keyframes kfShake     { 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }
@keyframes kfWiggle    { 25% { transform: rotate(-6deg); } 75% { transform: rotate(6deg); } }
@keyframes kfGradient  { 0%,100% { background-position: 0 50%; } 50% { background-position: 100% 50%; } }

@media (prefers-reduced-motion: reduce) {
  [class*='anim-'] { animation: none !important; opacity: 1 !important; transform: none !important; }
}
```

### Scroll-trigger helper (works with the library above)

Use `data-anim` and `data-delay` in HTML. The script adds the animation class only when the element becomes visible.

```html
<h2 data-anim='anim-fade-up'>Our Services</h2>
<div data-anim='anim-zoom-in' data-delay='200'>Card</div>
```

```javascript
const watcher = new IntersectionObserver((entries) => {
  entries.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return;
    target.style.animationDelay = (target.dataset.delay || 0) + 'ms';
    target.classList.add(target.dataset.anim);
    target.style.visibility = 'visible';
    watcher.unobserve(target);
  });
}, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-anim]').forEach(el => {
  el.style.visibility = 'hidden';
  watcher.observe(el);
});
```

## 36. Spring & Physics Easings (Premium Feel)

CSS cubic-beziers cannot overshoot more than once. For natural motion use the CSS `linear()` function or a spring library.

```css
:root {
  /* Soft spring */
  --spring: linear(0, .009, .035 2.1%, .141, .281 6.7%, .723 12.9%, .938 16.7%, 1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163 27%, 1.154, 1.129 32.8%, 1.051 39.6%, 1.017 43.1%, .991, .977 51%, .975 57.1%, .997 69.8%, 1.003 76.9%, 1);
}
.spring-card { transition: transform 600ms var(--spring); }
.spring-card:hover { transform: scale(1.08) rotate(-2deg); }
```

- **Framer Motion:** `transition={{ type: 'spring', stiffness: 260, damping: 20 }}`
- **GSAP:** `ease: 'elastic.out(1, 0.4)'` or `'back.out(1.7)'`
- **Rule of thumb:** higher stiffness = snappier, higher damping = less wobble, higher mass = heavier feel.

## 37. Master Timing Catalog (One-Page Summary)

| Category | Typical duration | Easing | Stagger |
| --- | --- | --- | --- |
| Hover color / shadow | 150–250 ms | ease-out | none |
| Button press | 80–120 ms | ease-in-out | none |
| Tooltip / dropdown | 150–250 ms | ease-out | 40 ms items |
| Modal in / out | 300 / 200 ms | ease-out / ease-in | none |
| Toast | 300 ms | ease-out | none |
| Card entrance | 500–700 ms | ease-out | 80–120 ms |
| Heading line reveal | 700–900 ms | ease-out expo | 100–150 ms |
| Letter split text | 500 ms | ease-out | 20–40 ms |
| Page transition | 400–600 ms | ease-in-out | none |
| Hero intro sequence | 1–2 s total | mixed | 150–300 ms steps |
| Parallax / scroll-linked | linked to scroll | linear | none |
| Ambient background | 8–20 s | ease-in-out | random delays |
| Loaders | 0.8–1.5 s loop | linear | 100–200 ms |
| Counters | 1.5–2 s | ease-out cubic | none |

## 38. Extra Libraries Worth Knowing

| Library | Use it for |
| --- | --- |
| **AutoAnimate** | One-line smooth add/remove/reorder of lists |
| **Splitting.js / SplitType** | Split text into chars, words and lines for stagger effects |
| **Typed.js** | Typewriter and rotating text |
| **Vanilla-Tilt.js** | Ready 3D tilt with glare |
| **canvas-confetti** | Confetti and fireworks in one function call |
| **Rellax / Simple Parallax** | Easy parallax with data attributes |
| **Barba.js** | SPA-style page transitions on normal multi-page sites |
| **Swup** | Lightweight page transitions with CSS classes |
| **Hover.css / Animista** | Large visual collections of copy-paste effects |
| **Animate.css** | Class-based entrance, exit and attention effects |
| **Rive** | Interactive state-machine animations (buttons, mascots) |
| **Spline** | Embeddable 3D scenes with mouse and scroll interaction |
| **Theatre.js** | Timeline editor for complex choreographed animations |
| **Motion One / Popmotion** | Tiny animation engines with springs |
| **Matter.js** | Real physics (falling, colliding objects) |
| **PixiJS / OGL** | High-performance WebGL effects and shader backgrounds |
| **Locomotive Scroll / Lenis** | Inertia scrolling with scroll-speed hooks |
| **Embla / Swiper** | Touch carousels with many transition styles |

## 39. Starter Page Checklist (Pick From the Library)

1. **On load:** preloader or fast fade, navbar slide-down, hero line-mask reveal (Sections 3, 21).
2. **Hero:** animated gradient or blob background, floating object, magnetic CTA (Sections 5, 9, 22).
3. **While scrolling:** progress bar, stagger reveals, counters, one parallax or pinned storytelling section (Sections 4, 25).
4. **Cards and images:** lift, zoom, spotlight or tilt on hover (Sections 5, 24, 27).
5. **Interactions:** ripple, toggles, floating labels, toasts (Sections 12, 28, 29).
6. **Navigation:** sticky shrink, underline hover, animated mobile menu (Section 7).
7. **Between pages:** View Transitions or curtain (Sections 8, 33).
8. **Polish:** reduced-motion support, GPU-only properties, test on mobile (Sections 17, 18).

# Part 3: The Popular Website Effects Collection

Part 3 covers the effects that top modern websites (SaaS, agency, portfolio, e-commerce, startup) use most. It is organized by website section and by technique, with a difficulty rating on each so you can pick quickly: **Easy** (CSS only), **Medium** (small JavaScript), **Advanced** (library or WebGL).

## 40. Hero Section Patterns

The hero is the first thing visitors see, so this is where animation matters most.

| Pattern | Difficulty | Target | Movement | Timing |
| --- | --- | --- | --- | --- |
| Full-screen video hero | Easy | Background video + overlay | Slow autoplay loop, text fades up over it | Text 800 ms |
| Split hero | Easy | Left text, right image | Text slides from left, image from right | 800 ms, 150 ms offset |
| Floating cards hero | Medium | UI mockup cards around a headline | Cards float at different speeds and react to mouse | 4-6 s loops |
| Scroll indicator | Easy | Mouse icon or arrow at the bottom | Dot scrolls down inside the mouse, arrow bounces | 1.6 s loop |
| Headline with rotating word | Medium | One word in the headline | Words swap with a vertical slide | 2.5 s each |
| Zoom-out hero | Medium | Hero image or video | Starts zoomed in, settles to normal on load | 1.8 s |
| Mouse-parallax hero | Medium | Layered images | Each layer moves a different amount with the mouse | Real time |
| Gradient mesh hero | Easy | Background | 4-5 blurred gradients drifting | 20 s loops |
| Logo cloud under hero | Easy | Partner logos | Infinite marquee, grayscale to color on hover | 30 s loop |
| Announcement pill | Easy | Small badge above headline | Shimmering border, arrow slides on hover | 3 s shimmer |

```css
/* Scroll indicator (mouse) */
.mouse { width: 26px; height: 42px; border: 2px solid #fff; border-radius: 14px; position: relative; }
.mouse::after { content: ''; position: absolute; top: 8px; left: 50%; width: 4px; height: 8px; margin-left: -2px; background: #fff; border-radius: 2px; animation: wheel 1.6s ease-in-out infinite; }
@keyframes wheel { 0% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; transform: translateY(16px); } }

/* Zoom-out hero on load */
.hero-bg { animation: heroZoom 1.8s var(--ease-out) both; }
@keyframes heroZoom { from { transform: scale(1.25); } to { transform: scale(1); } }

/* Shimmering announcement pill */
.pill { position: relative; padding: 6px 16px; border-radius: 999px; background: #1a1a2e; color: #fff; overflow: hidden; }
.pill::before { content: ''; position: absolute; inset: 0; background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,.25) 50%, transparent 70%); background-size: 200% 100%; animation: shimmerPill 3s linear infinite; }
@keyframes shimmerPill { from { background-position: 200% 0; } to { background-position: -200% 0; } }

/* Rotating word (3 words, 7.5 s cycle) */
.rotator { display: inline-block; height: 1.2em; overflow: hidden; vertical-align: bottom; }
.rotator span { display: block; animation: rotateWords 7.5s ease-in-out infinite; }
@keyframes rotateWords { 0%,28% { transform: translateY(0); } 33%,61% { transform: translateY(-100%); } 66%,94% { transform: translateY(-200%); } 100% { transform: translateY(-300%); } }
/* HTML: <span class='rotator'><span>Websites<br>Apps<br>Brands<br>Websites</span></span> */
```

```javascript
// Mouse-parallax layers: <div class='layer' data-depth='0.05'>
const layers = document.querySelectorAll('.layer');
addEventListener('mousemove', e => {
  const x = (e.clientX / innerWidth - 0.5) * 2;
  const y = (e.clientY / innerHeight - 0.5) * 2;
  layers.forEach(l => {
    const d = parseFloat(l.dataset.depth);
    l.style.transform = `translate(${-x * d * 100}px, ${-y * d * 100}px)`;
  });
});
```

## 41. Modern UI Style Effects

These are visual styles combined with subtle motion that define the "modern" look.

| Style | Difficulty | Key properties | Motion to add |
| --- | --- | --- | --- |
| Glassmorphism | Easy | `backdrop-filter: blur()`, translucent background, light border | Cards float over moving gradient blobs |
| Neumorphism | Easy | Two opposite soft shadows | Button sinks (inset shadow) on press |
| Claymorphism | Easy | Large radius, inner + outer shadows, pastel colors | Squishy scale on press |
| Aurora background | Medium | Layered blurred gradients with `mix-blend-mode` | Slow drift, 20-30 s |
| Bento grid | Easy | Grid of rounded tiles with varied spans | Tile hover scale, staggered entrance |
| Gradient border | Medium | `conic-gradient` + mask or padding-box trick | Rotating border, 4 s |
| Dark glow | Easy | Colored `box-shadow` / `drop-shadow` on dark UI | Glow breathes, 2 s |
| Noise / grain | Easy | SVG noise overlay at 5-8% opacity | Grain jitter with `steps()` |
| Brutalist | Easy | Thick borders, hard offset shadows, bold type | Shadow offset collapses on hover |
| Retro / synthwave | Medium | Neon, grid floor, sun gradient | Grid scroll, sun pulse |

```css
/* Neumorphism press */
.neu { background: #e0e5ec; border-radius: 20px; box-shadow: 8px 8px 16px #a3b1c6, -8px -8px 16px #fff; transition: box-shadow 200ms; }
.neu:active { box-shadow: inset 6px 6px 12px #a3b1c6, inset -6px -6px 12px #fff; }

/* Brutalist hard-shadow button */
.brut { border: 3px solid #000; background: #ffe066; box-shadow: 6px 6px 0 #000; transition: transform 120ms, box-shadow 120ms; }
.brut:hover { transform: translate(6px, 6px); box-shadow: 0 0 0 #000; }

/* Film grain overlay (animated) */
.grain::after { content: ''; position: fixed; inset: -50%; pointer-events: none; opacity: .06;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence baseFrequency='.8' numOctaves='2'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
  animation: grainMove 1s steps(6) infinite; }
@keyframes grainMove { 0% { transform: translate(0,0); } 20% { transform: translate(-5%,3%); } 40% { transform: translate(3%,-4%); } 60% { transform: translate(-3%,5%); } 80% { transform: translate(4%,2%); } 100% { transform: translate(0,0); } }

/* Aurora */
.aurora { position: absolute; inset: 0; overflow: hidden; background: #0b0b1a; }
.aurora i { position: absolute; width: 60vw; height: 60vw; border-radius: 50%; filter: blur(100px); mix-blend-mode: screen; opacity: .55; animation: auroraMove 24s ease-in-out infinite alternate; }
.aurora i:nth-child(1) { background: #6c5ce7; top: -20%; left: -10%; }
.aurora i:nth-child(2) { background: #00cec9; top: 30%; right: -20%; animation-delay: -8s; }
.aurora i:nth-child(3) { background: #fd79a8; bottom: -30%; left: 20%; animation-delay: -16s; }
@keyframes auroraMove { to { transform: translate(10vw, -8vh) scale(1.25) rotate(40deg); } }
```

## 42. Custom Cursor System (Full Version)

A complete cursor with a dot, a trailing ring, hover growth, and a text label for images.

```html
<div class='cursor-dot'></div>
<div class='cursor-ring'><span></span></div>
<a href='#' data-cursor='View'>Project</a>
```

```css
body { cursor: none; }
.cursor-dot, .cursor-ring { position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999; border-radius: 50%; }
.cursor-dot  { width: 8px; height: 8px; background: #fff; margin: -4px 0 0 -4px; mix-blend-mode: difference; }
.cursor-ring { width: 40px; height: 40px; margin: -20px 0 0 -20px; border: 1.5px solid #fff; mix-blend-mode: difference;
  display: grid; place-items: center; transition: width 250ms var(--ease-out), height 250ms var(--ease-out), margin 250ms var(--ease-out), background 250ms; }
.cursor-ring.hover { width: 80px; height: 80px; margin: -40px 0 0 -40px; background: #fff; }
.cursor-ring span { font-size: 12px; color: #000; opacity: 0; transition: opacity 200ms; }
.cursor-ring.label span { opacity: 1; }
@media (hover: none) { .cursor-dot, .cursor-ring { display: none; } body { cursor: auto; } }
```

```javascript
const dot = document.querySelector('.cursor-dot');
const ring = document.querySelector('.cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;
addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  dot.style.transform = `translate(${mx}px, ${my}px)`;
});
(function loop() {
  rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
  ring.style.transform = `translate(${rx}px, ${ry}px)`;
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    ring.classList.add('hover');
    if (el.dataset.cursor) { ring.querySelector('span').textContent = el.dataset.cursor; ring.classList.add('label'); }
  });
  el.addEventListener('mouseleave', () => ring.classList.remove('hover', 'label'));
});
```

## 43. Smooth Scrolling & Scroll Control

| Technique | Difficulty | What it does | Tool |
| --- | --- | --- | --- |
| Inertia smooth scroll | Easy | Page glides instead of stepping; the "expensive site" feel | Lenis |
| Anchor smooth scroll | Easy | Nav links glide to sections | CSS `scroll-behavior: smooth` |
| Scroll snap sections | Easy | Full-screen sections lock into place | CSS scroll-snap |
| Scroll-jacking (use rarely) | Advanced | Wheel drives a custom animation | GSAP Observer |
| Scroll lock for modals | Easy | Page stops scrolling behind overlays | `overflow: hidden` on body |
| Scroll velocity effects | Medium | Skew or stretch content based on scroll speed | Lenis `velocity` |
| Scroll to top button | Easy | Fade-in button after 400 px, smooth return | JS |

```html
<script src='https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js'></script>
```

```javascript
const lenis = new Lenis({ duration: 1.2, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);

// Connect with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

// Skew text based on scroll velocity
lenis.on('scroll', ({ velocity }) => {
  document.querySelectorAll('.skew-on-scroll').forEach(el => {
    el.style.transform = `skewY(${Math.max(-8, Math.min(8, velocity * 0.3))}deg)`;
  });
});
```

## 44. GSAP ScrollTrigger Recipes (Most Used by Agencies)

```html
<script src='https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'></script>
<script src='https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js'></script>
```

```javascript
gsap.registerPlugin(ScrollTrigger);

// 1. Reveal every .reveal element with stagger inside its section
gsap.utils.toArray('.reveal-group').forEach(group => {
  gsap.from(group.children, {
    y: 60, opacity: 0, duration: 0.9, ease: 'power3.out', stagger: 0.12,
    scrollTrigger: { trigger: group, start: 'top 80%' }
  });
});

// 2. Pinned section with scrubbed timeline (storytelling)
const tl = gsap.timeline({
  scrollTrigger: { trigger: '.story', start: 'top top', end: '+=3000', scrub: 1, pin: true }
});
tl.from('.step-1', { opacity: 0, y: 80 })
  .to('.step-1', { opacity: 0, y: -80 }, '+=0.5')
  .from('.step-2', { opacity: 0, y: 80 })
  .to('.bg-image', { scale: 1.3 }, 0);

// 3. Horizontal scroll gallery
const track = document.querySelector('.h-track');
gsap.to(track, {
  x: () => -(track.scrollWidth - innerWidth),
  ease: 'none',
  scrollTrigger: { trigger: '.h-wrap', start: 'top top', end: () => '+=' + track.scrollWidth, scrub: true, pin: true, invalidateOnRefresh: true }
});

// 4. Parallax any element via data-speed
gsap.utils.toArray('[data-speed]').forEach(el => {
  gsap.to(el, { yPercent: -parseFloat(el.dataset.speed) * 100, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
});

// 5. Text words highlight as you scroll
gsap.to('.word', { opacity: 1, stagger: 0.1, ease: 'none',
  scrollTrigger: { trigger: '.statement', start: 'top 70%', end: 'bottom 40%', scrub: true } });

// 6. Number counter
gsap.utils.toArray('.count').forEach(el => {
  const obj = { v: 0 };
  gsap.to(obj, { v: +el.dataset.to, duration: 2, ease: 'power2.out', onUpdate: () => el.textContent = Math.round(obj.v).toLocaleString(),
    scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
});
```

**Key ScrollTrigger options:** `start`/`end` (when it begins and ends), `scrub` (tie to scroll, number = smoothing), `pin` (freeze element), `once` (play once), `toggleActions` (play, pause, resume, reverse), `markers: true` (debug).

## 45. React & Framer Motion Recipes

```jsx
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// 1. Fade-up on scroll into view
const FadeUp = ({ children, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.3 }}
    transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
  >{children}</motion.div>
);

// 2. Staggered list
const list = { show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
<motion.ul variants={list} initial='hidden' animate='show'>
  {items.map(i => <motion.li key={i} variants={item}>{i}</motion.li>)}
</motion.ul>

// 3. Hover + tap spring button
<motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
  transition={{ type: 'spring', stiffness: 400, damping: 17 }}>Click</motion.button>

// 4. Scroll-linked progress bar and parallax
const { scrollYProgress } = useScroll();
<motion.div style={{ scaleX: scrollYProgress, transformOrigin: '0 50%' }} className='progress' />
const y = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);

// 5. Modal with enter + exit animation
<AnimatePresence>
  {open && (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}>
      Modal
    </motion.div>
  )}
</AnimatePresence>

// 6. Shared element (card to detail) with layoutId
<motion.img layoutId={`img-${id}`} src={src} />

// 7. Drag with elastic snap-back
<motion.div drag dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }} dragElastic={0.3} />
```

## 46. Navigation Patterns (More)

| Pattern | Difficulty | Movement | Timing |
| --- | --- | --- | --- |
| Sliding pill indicator | Medium | A highlight pill glides behind the hovered nav link | 300 ms |
| Full-screen menu with circle expand | Medium | Circle clip-path grows from the hamburger to cover the page, links stagger in | 700 ms + 80 ms stagger |
| Hamburger to X morph | Easy | Top and bottom bars rotate, middle fades | 300 ms |
| Slide-in drawer | Easy | Panel slides from the side with a dimmed overlay | 350 ms |
| Mega menu | Medium | Panel fades and slides down, columns stagger | 250 ms |
| Floating pill navbar | Easy | Centered pill nav with blur, shrinks on scroll | 300 ms |
| Dock-style magnify | Advanced | Icons scale based on cursor distance (macOS dock) | Real time |
| Bottom tab bar (mobile) | Easy | Active icon lifts and gets a dot | 250 ms |
| Breadcrumb draw | Easy | Separators fade in one by one | 40 ms stagger |
| Table of contents highlight | Medium | Active section link highlighted by scroll position | 250 ms |

```css
/* Hamburger to X */
.burger span { display: block; width: 26px; height: 2px; background: #fff; margin: 6px 0; transition: transform 300ms var(--ease-out), opacity 200ms; }
.burger.open span:nth-child(1) { transform: translateY(8px) rotate(45deg); }
.burger.open span:nth-child(2) { opacity: 0; }
.burger.open span:nth-child(3) { transform: translateY(-8px) rotate(-45deg); }

/* Full-screen menu circle reveal */
.menu { position: fixed; inset: 0; background: #111; clip-path: circle(0 at calc(100% - 40px) 40px); transition: clip-path 700ms var(--ease-in-out); }
.menu.open { clip-path: circle(150% at calc(100% - 40px) 40px); }
.menu a { opacity: 0; transform: translateY(30px); transition: 500ms var(--ease-out); }
.menu.open a { opacity: 1; transform: none; }
.menu.open a:nth-child(1) { transition-delay: 300ms; } .menu.open a:nth-child(2) { transition-delay: 380ms; } .menu.open a:nth-child(3) { transition-delay: 460ms; }
```

```javascript
// Sliding pill indicator
const nav = document.querySelector('.nav'); const pill = nav.querySelector('.pill-bg');
nav.querySelectorAll('a').forEach(a => a.addEventListener('mouseenter', () => {
  const r = a.getBoundingClientRect(), n = nav.getBoundingClientRect();
  pill.style.width = r.width + 'px'; pill.style.transform = `translateX(${r.left - n.left}px)`;
}));
/* .pill-bg { position:absolute; height:100%; border-radius:999px; background:rgba(255,255,255,.15); transition: transform 300ms var(--ease-out), width 300ms var(--ease-out); } */

// Highlight active section in a table of contents
const links = document.querySelectorAll('.toc a');
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.hash === '#' + e.target.id));
}), { rootMargin: '-40% 0px -55% 0px' });
document.querySelectorAll('section[id]').forEach(s => spy.observe(s));
```

## 47. Sliders & Carousels

| Type | Difficulty | Effect | Tool |
| --- | --- | --- | --- |
| Infinite logo carousel | Easy | Endless horizontal loop, pauses on hover | CSS |
| Testimonial fade slider | Medium | Quotes cross-fade, avatars scale | Swiper `effect: 'fade'` |
| Coverflow | Medium | Center slide big, sides rotated in 3D | Swiper `effect: 'coverflow'` |
| Cards slider | Medium | Stack of cards, top one swipes out | Swiper `effect: 'cards'` |
| Thumbnail gallery | Medium | Main image + clickable thumbs synced | Swiper thumbs |
| Vertical slider | Easy | Slides move up/down with wheel | Swiper `direction: 'vertical'` |
| Autoplay with progress bar | Medium | Bar fills for each slide duration | Swiper + CSS |
| Free-drag with inertia | Medium | Drag and fling, momentum scroll | Embla |
| Creative transitions | Advanced | Slides rotate, scale, or slide with parallax | Swiper `effect: 'creative'` |

```css
/* Infinite logo carousel with pause on hover and edge fade */
.logos { overflow: hidden; mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.logos-track { display: flex; gap: 60px; width: max-content; animation: scrollLogos 30s linear infinite; }
.logos:hover .logos-track { animation-play-state: paused; }
@keyframes scrollLogos { to { transform: translateX(-50%); } }
/* duplicate the logos once inside .logos-track so the loop is seamless */
```

```javascript
new Swiper('.swiper', {
  effect: 'coverflow', grabCursor: true, centeredSlides: true, slidesPerView: 'auto', loop: true,
  coverflowEffect: { rotate: 40, stretch: 0, depth: 150, modifier: 1, slideShadows: true },
  autoplay: { delay: 4000, disableOnInteraction: false },
  pagination: { el: '.swiper-pagination', clickable: true }
});
```

## 48. Pricing, SaaS & Conversion Effects

| Effect | Difficulty | Target | Movement |
| --- | --- | --- | --- |
| Monthly/yearly toggle | Medium | Price numbers | Digits roll up or down to the new price, toggle knob slides |
| Recommended plan glow | Easy | Middle pricing card | Rotating gradient border + slight scale |
| Feature list stagger | Easy | Check items | Ticks draw in one by one on scroll |
| Comparison row highlight | Easy | Table rows/columns | Row highlights, others dim on hover |
| Sticky CTA bar | Easy | Bottom or top bar | Slides in after the hero scrolls out |
| Countdown timer | Medium | Digits | Flip or slide transition per second |
| Social proof toast | Medium | Corner popup ("Aman just signed up") | Slides in every 8-12 s |
| Progress to goal | Easy | Bar or ring | Fills on scroll into view |
| Testimonial marquee wall | Easy | Two rows of cards | Rows scroll in opposite directions |
| Video play button pulse | Easy | Play icon | Expanding rings + scale on hover |

```css
/* Counter that rolls digits (CSS only, one digit) */
.digit { height: 1em; overflow: hidden; line-height: 1; }
.digit ol { margin: 0; padding: 0; list-style: none; transition: transform 600ms var(--ease-out); }
.digit[data-v='0'] ol { transform: translateY(0); }
.digit[data-v='1'] ol { transform: translateY(-1em); }
.digit[data-v='2'] ol { transform: translateY(-2em); }
/* continue for 3-9; each li is 1em tall */

/* Play button pulse rings */
.play { position: relative; width: 72px; height: 72px; border-radius: 50%; background: #fff; }
.play::before, .play::after { content: ''; position: absolute; inset: 0; border-radius: 50%; border: 2px solid #fff; animation: playRing 2s ease-out infinite; }
.play::after { animation-delay: 1s; }
@keyframes playRing { to { transform: scale(1.8); opacity: 0; } }

/* Two-row testimonial wall, opposite directions */
.wall .row { display: flex; gap: 20px; width: max-content; animation: scrollLogos 40s linear infinite; }
.wall .row.reverse { animation-direction: reverse; }
```

## 49. Dark / Light Mode Toggle Transitions

```css
:root { --bg: #fff; --fg: #111; }
[data-theme='dark'] { --bg: #0b0b12; --fg: #f2f2f7; }
body { background: var(--bg); color: var(--fg); transition: background 400ms, color 400ms; }

/* Circular reveal using View Transitions */
::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
```

```javascript
const btn = document.querySelector('#theme-toggle');
btn.addEventListener('click', async e => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  if (!document.startViewTransition) { document.documentElement.dataset.theme = next; return; }
  const x = e.clientX, y = e.clientY;
  const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const t = document.startViewTransition(() => { document.documentElement.dataset.theme = next; });
  await t.ready;
  document.documentElement.animate(
    { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
    { duration: 600, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
  );
});
```

**Toggle icon animation:** sun rays rotate and scale to 0 while the moon crescent slides in, 400 ms with back easing.

## 50. Accordion, FAQ, Tabs & Steppers

| Component | Difficulty | Effect | Timing |
| --- | --- | --- | --- |
| FAQ accordion | Easy | Smooth height via grid rows, plus icon rotates to x | 300 ms |
| Native details animation | Easy | `<details>` content fades and slides on open | 250 ms |
| Tabs with sliding underline | Medium | Underline width and position animate to the active tab | 300 ms |
| Tab content slide | Easy | Panels fade and slide 20 px | 300 ms |
| Vertical stepper | Medium | Line fills down as steps complete, circle becomes a check | 400 ms |
| Timeline reveal | Medium | Items alternate left/right, center line draws with scroll | 700 ms |
| Segmented control | Easy | Pill slides between options | 250 ms |
| Expandable card list | Medium | Clicked card grows, siblings shift (FLIP) | 400 ms |

```css
/* FAQ accordion with plus-to-x icon */
.faq-item .icon { transition: transform 300ms var(--ease-out); }
.faq-item.open .icon { transform: rotate(45deg); }
.faq-item .body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 300ms var(--ease-out); }
.faq-item.open .body { grid-template-rows: 1fr; }
.faq-item .body > div { overflow: hidden; }

/* Animate native <details> (modern browsers) */
details { interpolate-size: allow-keywords; }
details::details-content { height: 0; overflow: hidden; transition: height 300ms, content-visibility 300ms allow-discrete; }
details[open]::details-content { height: auto; }

/* Timeline center line that draws on scroll */
.timeline::before { content: ''; position: absolute; left: 50%; top: 0; width: 2px; height: 100%; background: #6c5ce7;
  transform-origin: top; animation: lineGrow linear both; animation-timeline: view(); animation-range: entry 0% exit 100%; }
@keyframes lineGrow { from { transform: scaleY(0); } to { transform: scaleY(1); } }
```
