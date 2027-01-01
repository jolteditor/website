import { REPOSITORY } from './site';

/** What the site announces while there is no stable release. */
export const FIRST_VERSION = '0.1.0';

/** Whether the stable version's page recommends canary. */
export const RECOMMEND_CANARY = true;

export interface Channel {
  id: 'stable' | 'canary';
  name: string;
  text: string;
  address: string;
  /** All files, and what has changed. */
  releases: string;
  systems: System[];
}

export interface System {
  id: 'macos' | 'windows' | 'linux';
  name: string;
  needs: string;
  ways: Way[];
}

/** One way to install Jolt. */
export interface Way {
  name: string;
  /** What the homepage calls it. */
  short: string;
  /** What keeps it up to date. */
  updates: string;
  files?: File[];
  /** Files in small links, for those who know which one they need. */
  table?: { system: string; files: File[] }[];
  command?: string;
  notes?: string[];
}

export interface File {
  label: string;
  /** Its name in a release, without the start that has the version. */
  name: FileName;
}

/** The files that the page offers. */
export const FILES = [
  'macos-aarch64.dmg',
  'windows-x86_64.exe',
  'windows-aarch64.exe',
  'linux-x86_64.deb',
  'linux-x86_64.rpm',
  'linux-x86_64.tar.gz',
  'linux-aarch64.deb',
  'linux-aarch64.rpm',
  'linux-aarch64.tar.gz',
] as const;
export type FileName = (typeof FILES)[number];

const SCRIPTS = 'https://updates.jolteditor.com';
const PACKAGES = 'https://packages.jolteditor.com';
const ITSELF = 'Updates automatically';
const MACOS_NO_WARNING = 'Opens without the macOS warning.';

function channel(id: Channel['id']): Channel {
  const canary = id === 'canary';
  const name = canary ? 'Jolt Canary' : 'Jolt';
  const app = canary ? 'jolt-canary' : 'jolt';
  const file = (label: string, name: FileName): File => ({ label, name });
  const files = (machine: 'x86_64' | 'aarch64') =>
    (['deb', 'rpm', 'tar.gz'] as const).map((kind) => file(`.${kind}`, `linux-${machine}.${kind}`));
  const script = `curl -fsSL ${SCRIPTS}/install.sh | ${canary ? 'JOLT_CHANNEL=canary ' : ''}sh`;

  return {
    id,
    name,
    text: canary ? 'Built from the latest changes. Can be installed alongside Jolt.' : 'Stable releases.',
    address: canary ? '/download/canary' : '/download',
    // Canary builds are the project's pre-releases. A text search would also match stable release notes.
    releases: `${REPOSITORY}/releases?q=${encodeURIComponent(`prerelease:${canary} draft:false`)}`,
    systems: [
      {
        id: 'macos',
        name: 'macOS',
        needs: 'Apple silicon, macOS 11 or later',
        ways: [
          {
            name: 'Installer',
            short: 'installer',
            updates: ITSELF,
            files: [file('Download .dmg', 'macos-aarch64.dmg')],
            notes: [
              `${name} isn’t notarized by Apple. If macOS won’t open it, go to System Settings > Privacy & Security and choose Open Anyway.`,
              'To skip this step, use Homebrew or the install script below.',
            ],
          },
          {
            name: 'Homebrew',
            short: 'Homebrew',
            updates: ITSELF,
            command: `brew install --cask jolteditor/tap/${app}`,
            notes: [MACOS_NO_WARNING],
          },
          {
            name: 'Script',
            short: 'script',
            updates: ITSELF,
            command: script,
            notes: [MACOS_NO_WARNING],
          },
        ],
      },
      {
        id: 'windows',
        name: 'Windows',
        needs: 'x64 or ARM64, Windows 10 or later',
        ways: [
          {
            name: 'Installer',
            short: 'installer',
            updates: ITSELF,
            files: [
              file('Download for x64', 'windows-x86_64.exe'),
              file('Download for ARM64', 'windows-aarch64.exe'),
            ],
            notes: [
              'Windows SmartScreen shows a warning, because the installer isn’t signed. Choose More info, then Run anyway.',
            ],
          },
          {
            name: 'PowerShell',
            short: 'PowerShell',
            updates: ITSELF,
            command: `${canary ? "$env:JOLT_CHANNEL = 'canary'; " : ''}irm ${SCRIPTS}/install.ps1 | iex`,
            notes: ['Installs the x64 or ARM64 version to match your PC.'],
          },
        ],
      },
      {
        id: 'linux',
        name: 'Linux',
        needs: 'x86-64 or ARM64, glibc 2.35 or later',
        ways: [
          {
            name: 'Debian, Ubuntu',
            short: 'apt',
            updates: 'Updated by apt',
            command: [
              'sudo apt install curl',
              `sudo curl -fsSL -o /etc/apt/sources.list.d/jolteditor.sources ${PACKAGES}/jolteditor.sources`,
              'sudo apt update',
              `sudo apt install ${app}`,
            ].join('\n'),
            notes: ['Debian 12 or later, Ubuntu 22.04 or later.'],
          },
          {
            name: 'Fedora',
            short: 'dnf',
            updates: 'Updated by dnf',
            command: [
              `sudo curl -fsSL -o /etc/yum.repos.d/jolteditor.repo ${PACKAGES}/jolteditor.repo`,
              `sudo dnf install ${app}`,
            ].join('\n'),
          },
          {
            name: 'Script',
            short: 'script',
            updates: ITSELF,
            command: script,
            notes: ['For any distribution. Installs to your home folder and doesn’t need sudo.'],
          },
          {
            name: 'Files',
            short: '.deb, .rpm, .tar.gz',
            updates: 'Only .tar.gz updates automatically',
            table: [
              { system: 'x86-64', files: files('x86_64') },
              { system: 'ARM64', files: files('aarch64') },
            ],
          },
        ],
      },
    ],
  };
}

export const CANARY = channel('canary');
export const STABLE = channel('stable');
export const CHANNELS = [STABLE, CANARY];
