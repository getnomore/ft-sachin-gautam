(()=>{
const chapters=[
'Project Start|Cap Marketing Shorts|Creative Brief|Campaign Goals|Audience Research|Brand Guidelines|Visual References|Mood Boards|Concept Design|Story Development',
'Short-Form Ads|Opening Hooks|Script Breakdown|Voiceover Scripts|Storyboards|Shot Lists|Scene Planning|Camera Angles|Product Shots|Call to Action',
'Footage Review|Media Bins|Proxy Workflow|Clip Markers|Best Takes|Audio Sync|Multicam Editing|Source Monitor|In & Out Points|Timeline Setup',
'Rough Cut|Scene Assembly|Story Beats|Dialogue Editing|Reaction Shots|B-Roll Inserts|Cutaways|Continuity Editing|Pacing|Fine Cut',
'Match Cuts|Jump Cuts|J-Cuts|L-Cuts|Split Edits|Ripple Trims|Roll Edits|Speed Ramps|Time Remapping|Freeze Frames',
'Motion Design|Keyframe Animation|Easing Curves|Graph Editor|Motion Paths|Shape Layers|Trim Paths|Logo Reveals|Animated Icons|Motion Blur',
'Title Design|Kinetic Type|Text Tracking|Lower Thirds|Animated Captions|Word Highlights|Subtitle Timing|Safe Margins|End Cards|Thumbnail Design',
'Visual Effects|Camera Tracking|Planar Tracking|Mask Animation|Rotoscoping|Chroma Key|Background Removal|Screen Replacement|Compositing|Light Wrap',
'Color Correction|White Balance|Exposure|Shot Matching|Color Curves|Skin Tones|Selective Color|Color Grading|Film Grain|Final Look',
'Sound Design|Room Tone|Noise Reduction|Dialogue Cleanup|Voiceover Mixing|Foley|Beat Matching|Music Editing|Audio Ducking|Final Mix',
'Picture Lock|Client Review|Edit Notes|Final Revisions|Caption Checks|Quality Control|Export Settings|Master Export|Vertical Cutdowns|Selected Projects'
].map(row=>row.split('|'))
const titles=chapters.flat(),heading=document.querySelector('h1'),label=document.createElement('span')
heading.setAttribute('aria-label','Selected Projects')
label.setAttribute('aria-hidden','true')
heading.replaceChildren(label)
const key='sg.title.chapter'
let chapter=crypto.getRandomValues(new Uint32Array(1))[0]%chapters.length
try{
const last=localStorage.getItem(key)
if(last!==null)chapter=(Number(last)+1)%chapters.length
localStorage.setItem(key,String(chapter))
}catch{}
const start=chapter*10
const still=matchMedia('(prefers-reduced-motion: reduce)').matches
function fit(){
label.style.fontSize=''
const max=innerWidth*(innerHeight<581?.45:.82)
if(label.offsetWidth>max)label.style.fontSize=max/label.offsetWidth+'em'
}
function render(step){
const index=(start+step)%titles.length
const words=titles[index].split(' '),accent=document.createElement('em')
accent.textContent=words.pop()
label.replaceChildren(words.length?words.join(' ')+' ':'',accent)
fit()
if(!still){
label.animate([{transform:'scale(1.12) rotate('+(step%2?1:-1)+'deg)'},{transform:'none'}],{duration:100,easing:'cubic-bezier(.16,1,.3,1)'})
accent.animate([{backgroundSize:'0% 3px'},{backgroundSize:'100% 3px'}],{duration:440,fill:'forwards',easing:'ease-out'})
}
}
render(0)
window.addEventListener('resize',fit)
{
const epoch=performance.now()
function next(){
const elapsed=performance.now()-epoch
render(Math.floor(elapsed/2000))
setTimeout(next,Math.ceil(2000-elapsed%2000)+1)
}
setTimeout(next,2000)
}
})()
