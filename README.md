# 🎉 Parul's Birthday Celebration Website 🎂

An interactive, responsive birthday celebration web application crafted exclusively for **Parul**, built with HTML5, CSS3, Web Audio API, and HTML5 Canvas.

## ✨ Features

- 🎵 **"Happy Birthday To You" Background Music**:
  - Procedurally synthesized polyphonic melody with harmonics, bassline, and chords using the **Web Audio API**.
  - Built-in **45-Second Celebration Timer**: Plays the festive melody for 45 seconds with smooth fade-out and auto-reset.
  - 100% offline-ready with zero external audio file dependencies.
  - Multi-instrument styles: **🔔 Chime Music Box**, **🎹 Warm Piano**, **🎷 Sunset Lofi**, and **👾 8-Bit Party Synth**.
  - Floating player with animated equalizer bars, play/pause toggle, volume slider, and mute button.
  - Procedural sound effects for: Balloon pops, candle blowing breath swoosh, celebration fanfare, confetti poppers, knife cake slicing, gift fortune opening, sparkler sizzling, and combo chimes.
- 🎁 **Surprise Entrance Overlay**:
  - Beautiful gift unboxing intro ("Open Your Birthday Surprise") that gracefully respects modern browser audio autoplay policies.
- 🎂 **Interactive Birthday Cake & Room Atmosphere**:
  - Multi-tier cake with flickering candle flames and golden halo glow reflections.
  - **Theatrical Candle Blowout**: Clicking candles or blowing into your microphone dims the room lights into authentic candlelight suspense before exploding with fireworks and celebration fanfare!
  - **Real-Life Microphone Breath Detection**: Extinguish candles with your actual breath using the Web Audio Analyser!
  - **Cake Slice & Knife**: Animated golden cake knife glides into the cake, serving a delicious strawberry cream slice.
- ✨ **Interactive Golden Sparkler Wand**:
  - Toggle the Magic Sparkler in the navbar, then click and drag anywhere across the screen to paint brilliant, sizzling golden sparkler light trails with realistic flying sparks!
- 🎈 **Interactive Floating Balloons & Mini-Game**:
  - Physics-based balloons (Oval, Heart 💖, and Star ⭐ shapes) rising into the sky.
  - **Combo Streak Multiplier**: Pop balloons in quick succession for escalating combo multipliers (`x2`, `x3`, `x5`, `x10!`) with streak counter and milestone rewards!
  - **Golden Jackpot Balloons**: Shimmering gold balloons with radiant auras granting `+50 pts` and grand fireworks!
- 🎊 **Confetti Cannon & Aerial Fireworks**:
  - Dual cannon bursts, letter flakes carrying the recipient's name, sparkling cursor trails, and multi-stage aerial fireworks.
- 💌 **Personalized Greeting Card & Wax-Sealed Letter**:
  - Parchment greeting letter sealed with an interactive **Golden Wax Seal** (tap to break open!) plus a **Save Keepsake Card (PNG)** download button.
  - **Interactive Golden Scratch-Off Surprise Ticket**: Rub away metallic gold foil to reveal a customizable secret birthday gift or treat.
  - **3D Flip Compliment Cards**: Three interactive cards revealing personalized reasons Parul is unforgettable.
  - **3D Swipeable Story Deck, Story Reel & Collage Export**: Interactive stacked portrait deck (`photos/photo1.jpg`–`photo4.jpg`) with frosted tap-to-unveil cards, story progress bars, swipe navigation, an animated **Play Story Reel**, and a downloadable **4-Photo Birthday Collage (PNG)**.
  - **Surprises Discovery Tracker**: Track unlocked surprises (`0 / 5`) toward a Grand Birthday Finale!
- 🎨 **Multi-Theme Support**:
  - **Midnight Galaxy** (Neon, deep violet, and gold)
  - **Rose Gold & Champagne** (Luxe romantic festive vibes)
  - **Party Carnival** (Vibrant electric sky and confetti)

---

## 🚀 How to Run Locally

### Option 1: Direct in Browser
Simply double-click `index.html` or right-click and choose **"Open with Chrome / Edge / Firefox"**.

### Option 2: Using a Local HTTP Server
Run any local server from this directory:

```bash
# Using Python
python -m http.server 8080

# Or using npx serve
npx serve .
```

Then visit [http://localhost:8080](http://localhost:8080) in your browser.

---

## 🎨 Optional URL Parameters

You can optionally pre-select a theme or age/message via URL parameters:

| Parameter | Description | Example |
| :--- | :--- | :--- |
| `age` | Age or milestone | `?age=25` |
| `from` | Sender's name / sign-off | `?from=Your%20Best%20Friends` |
| `msg` | Custom heartfelt wish message | `?msg=Wishing+you+the+happiest+birthday!` |
| `gift` | Secret scratch-off gift text | `?gift=Dinner+treat+on+me!` |
| `c1`, `c2`, `c3` | Custom text for the 3 flip cards | `?c1=Your+smile+lights+up+the+room` |
| `theme` | Theme (`galaxy`, `rosegold`, `carnival`) | `?theme=rosegold` |

---

## 🌐 Deploying to GitHub Pages (Step-by-Step)

This website has zero build steps and zero server dependencies, making it 100% plug-and-play on GitHub Pages:

### Step 1: Create a New GitHub Repository
1. Go to [GitHub.com](https://github.com) and click **New Repository**.
2. Name it (e.g., `birthday-wish` or `suhani-birthday`).
3. Set visibility to **Public** and do NOT initialize with a README (this repository already has one).
4. Click **Create repository**.

### Step 2: Push Your Code
Open your terminal (PowerShell or Git Bash) inside this project folder:

```bash
git init
git add .
git commit -m "feat: launch flawless interactive birthday celebration"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPOSITORY_NAME.git
git push -u origin main
```
*(Replace `YOUR_GITHUB_USERNAME` and `YOUR_REPOSITORY_NAME` with your actual GitHub username and repository name).*

### Step 3: Turn on GitHub Pages
1. In your GitHub repository, click the **Settings** tab.
2. In the left sidebar, click **Pages**.
3. Under **Branch**, select **`main`** and **`/ (root)`**.
4. Click **Save**.
5. Within 30 to 60 seconds, GitHub will give you your live URL:
   `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY_NAME/`

Enjoy your celebration! 🎉🎂✨
