import type { ImageMetadata } from 'astro';
import crops from './crops.json';
import agents from '../assets/screenshots/agents.png';
import agentsPhone from '../assets/screenshots/agents-phone.png';
import editor from '../assets/screenshots/editor.png';
import editorPhone from '../assets/screenshots/editor-phone.png';
import git from '../assets/screenshots/git.png';
import gitPhone from '../assets/screenshots/git-phone.png';
import languages from '../assets/screenshots/languages.png';
import languagesPhone from '../assets/screenshots/languages-phone.png';
import remote from '../assets/screenshots/remote.png';
import remotePhone from '../assets/screenshots/remote-phone.png';
import search from '../assets/screenshots/search.png';
import searchPhone from '../assets/screenshots/search-phone.png';

export interface Feature {
  /** The part's address on the homepage, such as `/#agents`. */
  id: string;
  /** Written on a line of the bolt. Only the fourth line has room for more than seven letters. */
  name: string;
  text: string;
  /** The phone crop keeps the main action readable on a narrow screen. */
  screenshot?: { wide: ImageMetadata; phone: ImageMetadata; crop: number[]; alt: string };
  facts?: string[];
  languages?: string[];
}

/** One for each line of the bolt, in the order in which scrolling shows them. */
export const FEATURES: Feature[] = [
  {
    id: 'editor',
    name: 'Editor',
    text: 'Keep the files you’re working on side by side. Look up a function’s documentation right where you’re using it.',
    screenshot: {
      wide: editor,
      phone: editorPhone,
      crop: crops.editor,
      alt: 'Jolt’s project tree and Rust editor with documentation for File::open',
    },
  },
  {
    id: 'agents',
    name: 'Agents',
    text: 'Use the terminal to run a coding agent in its own Git worktree. Click a mark in the gutter to review or undo an edit.',
    screenshot: {
      wide: agents,
      phone: agentsPhone,
      crop: crops.agents,
      alt: 'Reviewing a change in the editor alongside other Git worktrees',
    },
  },
  {
    id: 'search',
    name: 'Search',
    text: 'Press Shift twice and start typing a file name, symbol, action or bit of text. Press Shift+Enter to open a match in a split.',
    screenshot: {
      wide: search,
      phone: searchPhone,
      crop: crops.search,
      alt: 'Search Everywhere showing Worktree symbols and a preview of the Rust definition',
    },
  },
  {
    id: 'languages',
    name: 'Languages',
    text: 'Tree-sitter handles highlighting. Completion, error messages and quick fixes depend on your language server.',
    screenshot: {
      wide: languages,
      phone: languagesPhone,
      crop: crops.languages,
      alt: 'Go completion suggestions in an HTTP server',
    },
    languages: ['Rust', 'Go', 'Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'HTML', 'CSS', 'JSON', 'YAML', 'TOML', 'Shell'],
  },
  {
    id: 'git',
    name: 'Git',
    text: 'Edit a file right in the diff. Commit a few lines and leave the rest for later. Browse the history of a file or a whole branch.',
    screenshot: {
      wide: git,
      phone: gitPhone,
      crop: crops.git,
      alt: 'A side-by-side diff adding cities and optional JSON formatting to a Go server',
    },
  },
  {
    id: 'remote',
    name: 'Remote',
    text: 'Connect to a Linux machine over SSH. Git, language servers and terminals run there. If you get disconnected, your commands keep running.',
    screenshot: {
      wide: remote,
      phone: remotePhone,
      crop: crops.remote,
      alt: 'A Go project connected over SSH with passing tests on a Linux server',
    },
  },
  {
    id: 'native',
    name: 'Native',
    text: 'Jolt is written in Rust and uses GPUI to draw the editor on your GPU. You don’t need to install a JVM.',
    facts: ['macOS on Apple silicon', 'Windows on x64 and ARM64', 'Linux on x64 and ARM64'],
  },
];
