import { RELEASES } from './site';

export interface System {
  id: string;
  name: string;
  /** The kind of file the installer is. */
  file: string;
  installer: string;
  command: string;
  note: string;
}

const SCRIPT = 'curl -fsSL https://updates.jolteditor.com/install.sh | sh';

export const SYSTEMS: System[] = [
  {
    id: 'macos',
    name: 'macOS',
    file: '.dmg',
    installer: RELEASES,
    command: SCRIPT,
    note: 'For Macs with Apple silicon.',
  },
  {
    id: 'windows',
    name: 'Windows',
    file: '.exe',
    installer: RELEASES,
    command: 'irm https://updates.jolteditor.com/install.ps1 | iex',
    note: 'For 64-bit Windows 10 or later, on x64 or ARM. If SmartScreen shows a warning, choose “More info”, then “Run anyway”.',
  },
  {
    id: 'linux',
    name: 'Linux',
    file: '.tar.gz',
    installer: RELEASES,
    command: SCRIPT,
    note: 'For x86-64 and ARM64, with glibc 2.35 or later.',
  },
];
