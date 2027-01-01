import { FEATURE, OPENING, total } from './steps';

const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const smooth = (value: number) => value * value * (3 - 2 * value);

/**
 * Turns the scroll position into two numbers for the styles:
 * - `--h` goes from 0, the opening, to 1, the menu.
 * - `--pos` is the feature that shows. It's between two of them while one replaces the other.
 *
 * Both follow the scrolling with a short delay, and always come to rest on a whole number.
 */
export function startTour(tour: HTMLElement) {
  const track = tour.querySelector<HTMLElement>('.track')!;
  const stage = tour.querySelector<HTMLElement>('.stage')!;
  const bolt = tour.querySelector<HTMLElement>('.bolt')!;
  const bar = tour.querySelector<HTMLElement>('.bar')!;
  const links = [...tour.querySelectorAll<HTMLAnchorElement>('[data-feature]')];
  const sections = [...tour.querySelectorAll<HTMLElement>('.deck > section')];
  const features = sections.length;

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 760px)');

  let h = 0;
  let pos = 0;
  let frame = 0;
  let drawn = 0;
  let scrolled = 0;
  let first = true;
  let previous = 0;
  let arrived = false;
  let shown = '';

  /** What the scroll position asks for. Once the scrolling stops, the opening goes to its nearer end. */
  function goal(idle: boolean): [h: number, pos: number] {
    const y = -track.getBoundingClientRect().top / (track.offsetHeight / total(features));
    const way = smooth(clamp(y / OPENING, 0, 1));
    const settle = idle || still.matches;
    // Scrolling on never plays the opening backwards, only scrolling back does.
    if (y < previous - 0.002) arrived = false;
    else if (settle && way >= 0.3) arrived = true;
    previous = y;
    return [
      arrived ? 1 : settle ? (way < 0.3 ? 0 : 1) : way,
      clamp(Math.floor((y - OPENING) / FEATURE), 0, features - 1),
    ];
  }

  function draw(now: number) {
    frame = 0;
    // A page can load before its window has a size. The resize then draws it.
    if (!track.offsetHeight || !bolt.offsetHeight) return;
    const idle = now - scrolled > 160;
    const [toH, toPos] = goal(idle);
    const part = first || still.matches ? 1 : 1 - Math.exp(-Math.min(50, now - drawn) / 85);
    drawn = now;
    first = false;
    h = Math.abs(toH - h) < 0.002 ? toH : h + (toH - h) * part;
    pos = Math.abs(toPos - pos) < 0.004 ? toPos : pos + (toPos - pos) * part;
    // The size of the bolt in the phone's bar, which is 41 px high.
    tour.style.setProperty('--small', (41 / bolt.offsetHeight).toFixed(4));
    tour.style.setProperty('--h', h.toFixed(4));
    tour.style.setProperty('--pos', pos.toFixed(4));
    show(h > 0.45, Math.round(pos));
    if (!idle || h !== toH || pos !== toPos) frame = requestAnimationFrame(draw);
  }

  function show(menu: boolean, current: number) {
    const state = `${menu} ${current} ${phone.matches}`;
    if (state === shown) return;
    shown = state;
    stage.classList.toggle('menu', menu);
    // The panels overlap. Only the visible one should allow selection, clicks and focus.
    sections.forEach((section, index) => {
      section.inert = !menu || index !== current;
    });
    // Its lines are links only while it is the menu. A phone has the names in the bar instead.
    bolt.inert = !menu || phone.matches;
    for (const link of links) {
      if (menu && Number(link.dataset.feature) === current) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    const name = bar.children[current] as HTMLElement;
    bar.scrollTo({ left: name.offsetLeft - 18, behavior: still.matches ? 'auto' : 'smooth' });
  }

  function update() {
    scrolled = performance.now();
    if (frame) return;
    drawn = scrolled;
    frame = requestAnimationFrame(draw);
  }

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}
