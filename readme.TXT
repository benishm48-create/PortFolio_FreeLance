BENISH M — PORTFOLIO — FILE GUIDE
==================================

Files:
  index.html        Page structure and content
  style.css          Design tokens, layout, all base styling
  responsive.css     All media queries (breakpoints: 1200px / 900px / 760px / 420px)
  script.js          Scrubber playhead + active-section highlight, mobile menu, contact form
  assets/            Images (placeholders below — swap with your own, same filenames)

Signature idea: the nav is a vertical "edit timeline" scrubber with timecodes
instead of a normal menu. Accent colors are split by discipline:
  teal    #34D1BF  → MERN / dev
  magenta #FF5E7E  → marketing / ads
  amber   #F5B942  → video / creative
  violet  #9C8CF5  → tools

REPLACE THESE PLACEHOLDER IMAGES (currently generated dark gradients):
  assets/hero-bg.jpg          → your hero background photo (send this and I'll swap it)
  assets/profile-hero.jpg     → your photo, portrait crop, for the hero
  assets/profile-about.jpg    → your photo, portrait crop, for About
  assets/contact-bg.jpg       → optional background texture for Contact
  assets/project-*.jpg        → screenshots of your 4 web projects
  assets/video-*.jpg          → thumbnails from your reels/shorts/ads

Also update:
  - assets/Benish-M-Resume.pdf (Download Resume button — add your actual PDF)
  - Phone number and WhatsApp/Fiverr/Upwork links in the Contact section (index.html)
  - Live/GitHub links on each project card
  - Contact form: currently just shows an alert on submit. To make it actually
    send email, sign up for EmailJS or Formspree (free tiers) and follow their
    setup docs — a couple lines in script.js is all that changes.

To preview: open index.html directly in a browser, or run a local server:
  python3 -m http.server 8000