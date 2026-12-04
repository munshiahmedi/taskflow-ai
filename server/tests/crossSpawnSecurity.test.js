const path = require('path');

const lockfile = require(path.join(__dirname, '..', 'package-lock.json'));

function parseVersion(version) {
  return version.split('.').map((part) => Number.parseInt(part, 10));
}

describe('cross-spawn dependency', () => {
  it('is pinned to a version that fixes GHSA-ghv9-86vm-4v8m', () => {
    const entry = lockfile.packages && lockfile.packages['node_modules/cross-spawn'];

    expect(entry).toBeDefined();

    const [major, minor, patch] = parseVersion(entry.version);
    const isFixed =
      major > 7 ||
      (major === 7 && (minor > 1 || (minor === 1 && patch >= 0)));

    expect({ version: entry.version, isFixed }).toEqual({
      version: '7.1.0',
      isFixed: true,
    });
  });
});
