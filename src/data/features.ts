import type { ImageMetadata } from 'astro';
import agents from '../assets/screenshots/agents.png';
import agentsPhone from '../assets/screenshots/agents-phone.png';
import editor from '../assets/screenshots/editor.png';
import editorPhone from '../assets/screenshots/editor-phone.png';
import git from '../assets/screenshots/git.png';
import gitPhone from '../assets/screenshots/git-phone.png';
import search from '../assets/screenshots/search.png';
import searchPhone from '../assets/screenshots/search-phone.png';

export interface Feature {
  /** The part's address on the homepage, such as `/#agents`. */
  id: string;
  /** Written on a line of the bolt. Only the fourth line has room for more than seven letters. */
  name: string;
  text: string;
  inProgress?: boolean;
  /** `phone` is a part of the picture that can be read on a narrow screen. */
  screenshot?: { wide: ImageMetadata; phone: ImageMetadata; alt: string };
  facts?: string[];
  languages?: string[];
}

/** One for each line of the bolt, in the order in which scrolling shows them. */
export const FEATURES: Feature[] = [
  {
    id: 'editor',
    name: 'Editor',
    text: 'Tabs, splits, several carets, folding, live templates and inlay hints. Light and dark themes, color schemes and custom shortcuts.',
    screenshot: { wide: editor, phone: editorPhone, alt: 'Jolt with a Rust file open beside the project tree' },
  },
  {
    id: 'agents',
    name: 'Agents',
    text: 'Run a coding agent in your project and its changes show up in Jolt at once. Every changed line is marked, and can be compared or undone. Running agents inside Jolt is in progress.',
    inProgress: true,
    screenshot: {
      wide: agents,
      phone: agentsPhone,
      alt: 'Jolt after another program changed three files: the commit panel lists them, and a changed line is open with its old text below',
    },
  },
  {
    id: 'search',
    name: 'Search',
    text: 'Press Shift twice to search files, symbols, actions and text. Find and replace works on the whole project.',
    screenshot: {
      wide: search,
      phone: searchPhone,
      alt: 'The search window over the editor, with files and lines that contain the word helper',
    },
  },
  {
    id: 'languages',
    name: 'Languages',
    text: 'Completion, errors, quick fixes, navigation and renaming come from language servers.',
    languages: ['Rust', 'Go', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'HTML', 'CSS', 'JSON', 'YAML', 'TOML', 'Shell'],
  },
  {
    id: 'git',
    name: 'Git',
    text: 'Commit, log, branches, push, pull, merge, rebase, cherry-pick, stash and annotate. Changes are compared side by side, and can be edited there.',
    screenshot: { wide: git, phone: gitPhone, alt: 'The commit log below the editor' },
  },
  {
    id: 'remote',
    name: 'Remote',
    text: 'Work on a project on another machine as if it were on yours.',
    inProgress: true,
    facts: ['The files, Git and the language servers stay on the other machine.', 'The window runs on yours.'],
  },
  {
    // Measured on 2026-12-26 with a packaged build. Measure again for each release that is announced here.
    id: 'native',
    name: 'Native',
    text: 'Jolt is written in Rust and drawn on the GPU. Measured on an M3 Pro, with Jolt’s own 1,700 files as the project:',
    facts: [
      '0.4 seconds from start to an open project',
      'About 100 MB of memory, without language servers',
      '19 MB to download for macOS',
    ],
  },
];
