# SAM — Happy New Year Wish Website (v4)

Phone-first wish website: **24 code-made glowing 3D flower variants** (Three.js,
koi stock photo nahi). Animated heart + chhota stylish **SAM** wordmark brand hai.
Phool ke background me bada ghost text paane wale ka naam hota hai.

## Full screen
"Wish kholo" tap / Preview / corner wale full-screen button se webpage full
screen ho jati hai (browser ke tabs/options chhup jate hain, jahan browser
allow kare). Home screen par add karne se bhi bina browser UI ke khulti hai
(manifest.json). iPhone Safari me Fullscreen API limited hai — wahan
Share → Add to Home Screen se full screen milega.

## Recipient experience
1. Song laga ho to pehle **"Wish kholo"** tap screen (naam + animated heart) —
   tap karte hi chuna hua YouTube song part bajta hai.
2. Phir **full-screen quote animation** — words ek-ek karke cinematic style me
   aate hain, padhne ke baad dissolve hote hain.
3. Phir **3D phool bloom** hota hai, har flower ke apne butterflies aur visuals
   (hearts, girti pankhudiyan, fireflies, bokeh, pollen, stars aadi).
4. Phool ko finger se drag karke ghumao — drag karte waqt saara text chhup
   jata hai, sirf paane wale aur bhejne wale ka naam dikhta hai.

## Kaise use karein
1. **Naam likho** dabao — naam, apne words, bhejne wale ka naam, flower chuno.
2. **Song lagao (YouTube)** — song ka link paste karo, slider se best part ka
   start aur 15/30/45/60 sec duration chuno (WhatsApp story jaisa),
   "Yeh part suno" se test karo.
3. **Preview dekho** — bhejne se pehle poora recipient experience dekho.
4. **WhatsApp par bhejo** ya **Link copy karo**. Poster photo bhi download hoti hai.
   Jisko wish milegi, woh naam/quote badal kar aage kisi teesre ko bhej sakega.

## Chhota share link
`?v=1&t=Priya&m=...&y=<youtube-id>&s=30&d=30` — variant number, short keys,
default sender/quote omit. Purane lambe links (`?v=rose&to=&from=&msg=`) bhi
chalte hain. Koi URL shortener nahi.

## Design / credits
- Quote intro cinematic devotional-video style text reveal se inspired hai.
- Glowing code-made phoolon ki feel ka reference: @arpita_techai ki
  floating-flower-garden reel aur Argupta99/creative-code-reels repo
  (style inspiration only — code scratch se likha hai).
- Layout MotionSites ke cinematic slider pattern se inspired hai.
- 3D: Three.js (CDN), instanced petals, emissive glow, per-variant
  butterflies + ambient particles, koi heavy post-processing nahi.
- Song YouTube ke official IFrame player se bajta hai; kuch videos embed
  band rakhte hain, unme wish bina song ke chalti hai.
