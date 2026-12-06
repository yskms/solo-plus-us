/**
 * `patches/react-native-pager-view+<version>.patch` (applied by `postinstall` -> patch-package).
 *
 * Why it matters: Calendar turns the tab pager's own swiping off
 * (`scrollEnabled={false}`) so a JS PanResponder can swipe months
 * (`app/(tabs)/_layout.tsx`, `screens/CalendarScreen.tsx`). Without the patch,
 * Android's `NestedScrollableHost` still tells React Native a native gesture
 * started once the finger passes the touch slop, RN then cancels the JS touch,
 * and the month swipe never completes (found on the Android emulator, 2026-12-06).
 * iOS is unaffected. The failure is silent, and `tsc`/`jest` can't see it, so this
 * test checks that the installed copy is patched and that the patch still matches
 * the installed version.
 */
import fs from 'fs';
import path from 'path';

const root = path.join(__dirname, '..', '..');
const installedDir = path.join(root, 'node_modules', 'react-native-pager-view');
const hostFile = path.join(
  installedDir,
  'android/src/main/java/com/reactnativepagerview/NestedScrollableHost.kt',
);

describe('react-native-pager-view patch', () => {
  it('has a patch file for the installed version (a version bump needs the patch re-checked)', () => {
    const { version } = JSON.parse(fs.readFileSync(path.join(installedDir, 'package.json'), 'utf8')) as {
      version: string;
    };
    expect(fs.existsSync(path.join(root, 'patches', `react-native-pager-view+${version}.patch`))).toBe(true);
  });

  it('skips the native-gesture notification when the pager has swiping turned off', () => {
    const source = fs.readFileSync(hostFile, 'utf8');
    const guard = source.indexOf('!pager.isUserInputEnabled');
    const notify = source.indexOf('NativeGestureUtil.notifyNativeGestureStarted');
    expect(guard).toBeGreaterThan(-1);
    expect(notify).toBeGreaterThan(-1);
    // The guard must come first, i.e. return before the notification can run.
    expect(guard).toBeLessThan(notify);
  });

  it('only ever patches that one file (no Gradle build output mixed in)', () => {
    const patchFiles = fs.readdirSync(path.join(root, 'patches')).filter((f) => f.startsWith('react-native-pager-view+'));
    expect(patchFiles).toHaveLength(1);
    const patch = fs.readFileSync(path.join(root, 'patches', patchFiles[0]), 'utf8');
    const touched = patch.split('\n').filter((line) => line.startsWith('diff --git'));
    expect(touched).toHaveLength(1);
    expect(touched[0]).toContain('NestedScrollableHost.kt');
  });
});
