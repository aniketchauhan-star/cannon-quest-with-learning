
// =====================================================================
//  THE LEARNING SECTION, before the cannon game (the user, 16 Dec 2026: the Crown Quest learning section first;
//  when it is done, the question board says the recorded lines of recordings/3.mp3, and then the cannon game
//  starts), and its start screen is the page's first screen.
//  The learning is Zippy's Crown Quest (learning/: its own game, copied from github.com/aniketchauhan-star/crown-quest
//  as it was on 16 Dec 2026 (commit 116fd99), without its git history, with an embedded mode added: CQ.embed in
//  learning/js/main.js): its title screen, the balance levels, the practice equations, then its finale. It plays in
//  a frame (#learn) over the whole screen, so the two games never share a name, a style or a sound.
//  - The frame is made as boot ends (nothing waits before it), shown at once (the page has been the learning's dark
//    since its first paint: html.learning, set in src/00_head.html), and nothing of the cannon start screen is
//    fetched: the learning plays its own loading screen, then its own start screen (Zippy, Grumble and the crown, and
//    its Play button). The cannon game's scene is hidden under it, not drawn, its clock standing still (sleep).
//  - Its Play (tap): inside that tap, the cannon game's sound is opened too, and its music's player (onTap, boot: a
//    tablet only plays sound that a tap started). The learning's page calls CQHost.play straight from its tap where
//    the browser allows it (one origin), and says play as well. Only then does the cannon game fetch the rest of
//    its pictures and sounds, while the learning plays, so they never slow the learning's start screen.
//  - Its finale over (Zippy has danced, where Play again would have come), it says done: the deck comes back
//    under the frame and the frame fades out onto it, empty (close); the question board then says the two lines
//    that lead into the cannon game (learnFirst: voBridge1, voBridge2) and the cannon game starts as ever.
//  - Once a visit, like the tutorial: Home (the page again, in this visit) goes straight to the cannon game's own
//    start screen. Play again, on the end screen (the user, 17 Dec 2026), brings it back: the page again, the learning
//    first, as on the first visit (only the tutorial is left out: replayAll in src/40_game.js). ?learn=0 leaves it
//    out (for testing). A chapter link, index.html#L5, makes the learning's Play
//    start at that chapter (its screens: intro, L1–L3, L4a, L4c, L4e, L4g, L5–L9, P, finale), and ?cp= reaches it too.
//  - Messages: { cq: 'here' | 'hello' | 'play' | 'done' } from the frame ('here' from the top of its page, as it
//    begins to load; 'hello' once its scripts have run; 'play' as its Play is tapped; each is checked to come from
//    the frame). If the learning never comes, the cannon game shows its own start screen instead (lost): its page
//    has loaded without saying here (no learning/ folder next to the page: an error page), 3 s after that load, or
//    it hasn't said hello 45 s after the frame was made (it never loaded, or its scripts broke).
//  GSAP, opacity only (animation skill); under reduced motion the fade is a cut (Motion.d).
// =====================================================================
const Learn = {
  el: null, here: false, hello: false, tapped: false, ended: null, missing: false, onTap: null,
  // s: the frame's fade out; how long it is waited for to say here once its page has loaded, and hello once made
  FADE_OUT: 0.9, GRACE: 3, LOST: 45,
  // is the learning played this time? (src/00_head.html asks the same before the first paint)
  wanted() { return !G.learned && !this.missing && new URLSearchParams(location.search).get('learn') !== '0'; },
  // The frame, over the whole page, shown at once: the learning's own loading screen, then its start screen.
  // onTap: called inside the tap on its Play. Resolves true once its finale is over, or false if it never came
  open(onTap) {
    this.onTap = onTap;
    const q = new URLSearchParams(location.search); q.delete('learn'); q.set('embed', '1');
    const f = (this.el = document.createElement('iframe'));
    f.id = 'learn'; f.className = 'on'; f.title = T('learnTitle'); f.setAttribute('allow', 'autoplay *; fullscreen *');
    f.src = 'learning/index.html?' + q.toString() + location.hash;
    const over = new Promise((res) => (this.ended = res));
    // a page has loaded in it (not the blank one a frame starts with): the learning's said here long before. Its keys
    // (Enter or Space for Play) work from now on, without a first tap
    f.addEventListener('load', () => {
      try { if (f.contentWindow.location.href === 'about:blank') return; } catch (e) { /* (another origin: its page) */ }
      try { f.focus(); f.contentWindow.focus(); } catch (e) { /* (its keys then come with its first tap) */ }
      later(this.GRACE * 1000).then(() => { if (this.el === f && !this.here) this.lost(); });
    });
    later(this.LOST * 1000).then(() => { if (this.el === f && !this.hello) this.lost(); });
    addEventListener('message', this.onMsg);
    window.CQHost = { play: () => this.tap() }; // (what the learning's page calls from inside its Play tap: one origin)
    document.body.appendChild(f);
    this.sleep(true);
    return over;
  },
  onMsg: (e) => Learn.msg(e),
  msg(e) {
    if (!this.el || e.source !== this.el.contentWindow || !e.data || typeof e.data.cq !== 'string') return;
    this.here = true;
    const m = e.data.cq;
    if (m === 'hello') this.hello = true;
    else if (m === 'play') this.tap();
    else if (m === 'done' && this.ended) { const r = this.ended; this.ended = null; r(true); }
  },
  // its Play has been tapped (called straight from that tap where the browser allows it; else its message, a moment later)
  tap() {
    if (this.tapped || !this.el) return;
    this.tapped = true;
    if (this.onTap) this.onTap();
  },
  // it isn't there, or never answered: the frame goes, and the cannon game shows its own start screen (boot)
  lost() {
    this.missing = true;
    const r = this.ended; this.ended = null;
    this.remove();
    if (r) r(false);
  },
  fade(to, dur, ease) { return new Promise((res) => Motion.to(this.el, { opacity: to, duration: dur, ease, onComplete: res })); },
  // the cannon game's screen, asleep under the learning: hidden, not drawn, its life and its clock stopped
  sleep(on) { document.documentElement.classList.toggle('learning', on); Scenery.pause(on); Clock.paused = on; },
  // the deck comes back under the frame, and the frame fades out onto it; then it goes, and the learning with it
  async close() {
    if (!this.el) return;
    this.sleep(false);
    gsap.set(this.el, { opacity: 1 }); this.el.classList.remove('on'); // (it stays seen, as it is, until it fades)
    await this.fade(0, this.FADE_OUT, Motion.EASE.INOUT);
    this.remove();
  },
  remove() {
    removeEventListener('message', this.onMsg);
    if (this.el) { gsap.killTweensOf(this.el); this.el.remove(); this.el = null; }
    if (window.CQHost) delete window.CQHost;
    this.sleep(false);
    this.here = this.hello = false; this.ended = null;
  },
};
