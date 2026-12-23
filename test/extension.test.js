const assert = require('assert');
const fs = require('fs');
const path = require('path');
const vscode = require('vscode');
const extension = require('../extension');

const root = path.join(__dirname, '..');
const manifest = require('../package.json');
const themes = manifest.contributes.themes;

function parse(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map(x => x + x).join('');
  if (h.length === 8) h = h.slice(0, 6);
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function contrast(a, b) {
  const l = c => {
    const [r, g, bl] = parse(c).map(v => v / 255);
    const f = v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(bl);
  };
  const l1 = l(a), l2 = l(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function loadTheme(contribution) {
  const filePath = path.join(root, contribution.path);
  assert.ok(fs.existsSync(filePath), `Theme file missing: ${contribution.path}`);
  return { filePath, json: JSON.parse(fs.readFileSync(filePath, 'utf8')) };
}

suite('Aurora Theme manifest and themes', () => {
  test('All contributed themes exist and match their manifest entries', () => {
    assert.strictEqual(themes.length, 15, 'Should contribute 15 themes');
    const paths = new Set();
    for (const t of themes) {
      assert.ok(t.path.endsWith('-color-theme.json'), `${t.label}: use -color-theme.json suffix`);
      assert.ok(!paths.has(t.path), `Duplicate theme path: ${t.path}`);
      paths.add(t.path);
      const { json } = loadTheme(t);
      assert.strictEqual(json.name, t.label, `${t.path}: name must match label`);
      assert.strictEqual(json.type, t.uiTheme === 'vs-dark' ? 'dark' : 'light', `${t.path}: type must match uiTheme`);
    }
  });

  test('Theme tree data matches contributed theme labels', () => {
    const expected = themes.map(t => t.label).sort();
    const actual = extension.themeData.map(t => t.theme).sort();
    assert.deepStrictEqual(actual, expected, 'Sidebar theme list is out of sync with package.json');
  });

  test('Every contributed command is registered in extension.js', () => {
    const source = fs.readFileSync(path.join(root, 'extension.js'), 'utf8');
    for (const cmd of manifest.contributes.commands) {
      assert.ok(
        source.includes(`registerCommand('${cmd.command}'`),
        `Command declared but not registered: ${cmd.command}`
      );
    }
  });

  test('All themes have complete UI, syntax, semantic and terminal colors', () => {
    const requiredUI = [
      'editor.background', 'editor.foreground', 'editorCursor.foreground',
      'editor.lineHighlightBackground', 'editor.selectionBackground',
      'editorIndentGuide.background1', 'editorBracketMatch.background',
      'editorWidget.background', 'editorSuggestWidget.background',
      'input.background', 'button.background', 'list.activeSelectionBackground',
      'quickInput.background', 'menu.background', 'notifications.background',
      'focusBorder', 'errorForeground', 'editorError.foreground',
      'terminal.background', 'terminal.foreground', 'statusBar.background',
      'statusBar.foreground', 'sideBar.background', 'activityBar.background'
    ];
    const ansi = ['Black', 'Red', 'Green', 'Yellow', 'Blue', 'Magenta', 'Cyan', 'White'];
    for (const t of themes) {
      const { json } = loadTheme(t);
      assert.ok(Object.keys(json.colors).length >= 150, `${t.label}: too few UI colors`);
      for (const key of requiredUI) {
        assert.ok(json.colors[key], `${t.label}: missing ${key}`);
      }
      for (const name of ansi) {
        assert.ok(json.colors[`terminal.ansi${name}`], `${t.label}: missing terminal.ansi${name}`);
        assert.ok(json.colors[`terminal.ansiBright${name}`], `${t.label}: missing terminal.ansiBright${name}`);
      }
      assert.strictEqual(json.semanticHighlighting, true, `${t.label}: semantic highlighting disabled`);
      assert.ok(Object.keys(json.semanticTokenColors || {}).length >= 15, `${t.label}: too few semantic token colors`);
      assert.ok((json.tokenColors || []).length >= 25, `${t.label}: too few TextMate rules`);
    }
  });

  test('All themes meet contrast requirements', () => {
    for (const t of themes) {
      const { json } = loadTheme(t);
      const c = json.colors;
      const commentRule = (json.tokenColors || []).find(x =>
        Array.isArray(x.scope) ? x.scope.includes('comment') : x.scope === 'comment'
      );
      assert.ok(commentRule && commentRule.settings.foreground, `${t.label}: missing comment color`);
      const checks = [
        ['editor text', c['editor.foreground'], c['editor.background'], 4.5],
        ['comment', commentRule.settings.foreground, c['editor.background'], 3.0],
        ['button', c['button.foreground'], c['button.background'], 4.5],
        ['status bar', c['statusBar.foreground'], c['statusBar.background'], 4.5],
        ['side bar', c['sideBar.foreground'], c['sideBar.background'], 4.5],
        ['terminal', c['terminal.foreground'], c['terminal.background'], 4.5]
      ];
      for (const [label, fg, bg, min] of checks) {
        const ratio = contrast(fg, bg);
        assert.ok(ratio >= min, `${t.label}: ${label} contrast ${ratio.toFixed(2)} < ${min}`);
      }
    }
  });

  test('Extension activates without errors', async () => {
    await vscode.extensions.getExtension('zhangfengbotheme.AuroraTheme').activate();
    assert.ok(vscode.extensions.getExtension('zhangfengbotheme.AuroraTheme').isActive);
  });
});
