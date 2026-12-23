const vscode = require('vscode');
const path = require('path');

/**
 * @typedef {{ label: string, theme: string, description: string, type: 'dark' | 'light', swatch: string }} ThemeEntry
 */

// 与 package.json 中 contributes.themes 的 label 保持一致
/** @type {ThemeEntry[]} */
const themeData = [
  { label: 'Rainbow', theme: 'Aurora Dark - Rainbow', description: 'Aurora purple base with vibrant syntax accents', type: 'dark', swatch: 'aurora-rainbow.png' },
  { label: 'Cyber', theme: 'Aurora Dark - Cyber', description: 'Cyberpunk neon cyan on deep navy', type: 'dark', swatch: 'aurora-cyber.png' },
  { label: 'Neon', theme: 'Aurora Dark - Neon', description: 'Hot pink and electric green on violet-black', type: 'dark', swatch: 'aurora-neon.png' },
  { label: 'Matrix', theme: 'Aurora Dark - Matrix', description: 'Phosphor green terminal look on near-black', type: 'dark', swatch: 'aurora-matrix.png' },
  { label: 'Code Pro', theme: 'Aurora Dark - Code Pro', description: 'Neutral charcoal with classic VS Code blue', type: 'dark', swatch: 'aurora-code-pro.png' },
  { label: 'Midnight Coder', theme: 'Aurora Dark - Midnight Coder', description: 'Deep midnight blue with electric accents', type: 'dark', swatch: 'aurora-midnight-coder.png' },
  { label: 'One Dark', theme: 'Aurora Dark - One Dark', description: 'Classic Atom-inspired dark theme', type: 'dark', swatch: 'aurora-one-dark.png' },
  { label: 'GitHub Dark', theme: 'Aurora Dark - GitHub', description: 'GitHub Primer style with green status bar', type: 'dark', swatch: 'aurora-github-dark.png' },
  { label: 'Back', theme: 'Aurora Dark - Back', description: 'Warm amber and orange on espresso brown', type: 'dark', swatch: 'aurora-back.png' },
  { label: 'High Contrast', theme: 'Aurora Dark - High Contrast', description: 'Pure black with maximum contrast', type: 'dark', swatch: 'aurora-high-contrast.png' },
  { label: 'Colorblind', theme: 'Aurora Dark - Colorblind', description: 'Okabe-Ito colorblind-friendly palette', type: 'dark', swatch: 'aurora-colorblind.png' },
  { label: 'Bright', theme: 'Aurora Bright - Refresh', description: 'Cool blue-white with royal blue accent', type: 'light', swatch: 'aurora-bright.png' },
  { label: 'White', theme: 'Aurora Light - White', description: 'Warm paper cream with brick-brown accent', type: 'light', swatch: 'aurora-white.png' },
  { label: 'Solarized Light', theme: 'Aurora Light - Solarized', description: 'Classic Solarized with teal status bar', type: 'light', swatch: 'aurora-solarized-light.png' },
  { label: 'Pastel Light', theme: 'Aurora Light - Pastel', description: 'Soft sakura pink with pastel syntax', type: 'light', swatch: 'aurora-pastel-light.png' }
];

const CATEGORY_LABELS = {
  dark: 'Dark Themes',
  light: 'Light Themes'
};

class ThemeCategory extends vscode.TreeItem {
  /** @param {'dark' | 'light'} type */
  constructor(type) {
    super(CATEGORY_LABELS[type], vscode.TreeItemCollapsibleState.Collapsed);
    /** @type {'dark' | 'light'} */
    this.themeType = type;
    this.contextValue = 'themeCategory';
    this.iconPath = new vscode.ThemeIcon(type === 'dark' ? 'moon' : 'sun');
  }
}

class ThemeTreeItem extends vscode.TreeItem {
  /**
   * @param {ThemeEntry} theme
   * @param {boolean} isActive
   * @param {string} swatchPath
   */
  constructor(theme, isActive, swatchPath) {
    super(theme.label, vscode.TreeItemCollapsibleState.None);
    this.theme = theme.theme;
    this.description = isActive ? '✓ ' + theme.description : theme.description;
    this.tooltip = `${theme.theme}\n${theme.description}`;
    this.iconPath = vscode.Uri.file(swatchPath);
    this.contextValue = isActive ? 'activeTheme' : 'inactiveTheme';
    this.command = {
      command: 'AuroraTheme.switchToTheme',
      title: 'Switch to Theme',
      arguments: [theme.theme]
    };
  }
}

class ThemeTreeDataProvider {
  /** @param {string} extensionPath */
  constructor(extensionPath) {
    this.extensionPath = extensionPath;
    /** @type {vscode.EventEmitter<void>} */
    this._onDidChangeTreeData = new vscode.EventEmitter();
    this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    this.categories = {
      dark: new ThemeCategory('dark'),
      light: new ThemeCategory('light')
    };
  }

  refresh() {
    this._onDidChangeTreeData.fire(undefined);
  }

  /** @param {vscode.TreeItem} element */
  getTreeItem(element) {
    return element;
  }

  /** @param {ThemeCategory | ThemeTreeItem | undefined} element */
  getChildren(element) {
    if (!element) {
      return [this.categories.dark, this.categories.light];
    }
    if (element instanceof ThemeCategory) {
      const currentTheme = vscode.workspace.getConfiguration('workbench').get('colorTheme');
      return themeData
        .filter(theme => theme.type === element.themeType)
        .map(theme => new ThemeTreeItem(
          theme,
          theme.theme === currentTheme,
          path.join(this.extensionPath, 'images', 'swatches', theme.swatch)
        ));
    }
    return [];
  }
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const treeDataProvider = new ThemeTreeDataProvider(context.extensionPath);
  const treeView = vscode.window.createTreeView('AuroraTheme.themesView', {
    treeDataProvider,
    showCollapseAll: true
  });

  const switchToTheme = vscode.commands.registerCommand('AuroraTheme.switchToTheme', async (themeName) => {
    try {
      await vscode.workspace.getConfiguration('workbench').update(
        'colorTheme', themeName, vscode.ConfigurationTarget.Global
      );
      treeDataProvider.refresh();
      vscode.window.showInformationMessage(`Aurora Theme: Switched to ${themeName}`);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      vscode.window.showErrorMessage(`Aurora Theme: Failed to switch theme: ${message}`);
    }
  });

  const showThemesView = vscode.commands.registerCommand('AuroraTheme.showThemesView', () => {
    treeView.reveal(treeDataProvider.categories.dark, { expand: true, select: false, focus: true });
  });

  const refreshThemes = vscode.commands.registerCommand('AuroraTheme.refreshThemes', () => {
    treeDataProvider.refresh();
  });

  const enableAutoSwitch = vscode.commands.registerCommand('AuroraTheme.enableAutoSwitch', async () => {
    try {
      const config = vscode.workspace.getConfiguration();
      const enabled = config.get('window.autoDetectColorScheme');
      if (enabled) {
        await config.update('window.autoDetectColorScheme', false, vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(
          'Aurora Theme: Auto dark/light switch disabled. You can pick any theme freely now.'
        );
      } else {
        await config.update('window.autoDetectColorScheme', true, vscode.ConfigurationTarget.Global);
        await config.update('workbench.preferredDarkColorTheme', 'Aurora Dark - Rainbow', vscode.ConfigurationTarget.Global);
        await config.update('workbench.preferredLightColorTheme', 'Aurora Bright - Refresh', vscode.ConfigurationTarget.Global);
        vscode.window.showInformationMessage(
          'Aurora Theme: Following system dark/light mode. Click the sync icon again to turn it off.'
        );
      }
      treeDataProvider.refresh();
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      vscode.window.showErrorMessage(`Aurora Theme: Failed to toggle auto switch: ${message}`);
    }
  });

  const selectVariant = vscode.commands.registerCommand('AuroraTheme.selectVariant', async () => {
    const currentTheme = vscode.workspace.getConfiguration('workbench').get('colorTheme');
    const variants = themeData.map(theme => ({
      label: theme.label,
      description: theme.theme === currentTheme ? '$(check) ' + theme.description : theme.description,
      detail: theme.theme,
      theme: theme.theme
    }));

    const selected = await vscode.window.showQuickPick(variants, {
      placeHolder: 'Select Aurora Theme Variant',
      title: 'Aurora Theme Variants',
      matchOnDescription: true,
      matchOnDetail: true
    });

    if (selected) {
      await vscode.commands.executeCommand('AuroraTheme.switchToTheme', selected.theme);
    }
  });

  const configListener = vscode.workspace.onDidChangeConfiguration(e => {
    if (e.affectsConfiguration('workbench.colorTheme')) {
      treeDataProvider.refresh();
    }
  });

  const activeThemeListener = vscode.window.onDidChangeActiveColorTheme(() => {
    treeDataProvider.refresh();
  });

  context.subscriptions.push(
    switchToTheme,
    showThemesView,
    refreshThemes,
    enableAutoSwitch,
    selectVariant,
    configListener,
    activeThemeListener,
    treeView
  );
}

function deactivate() {}

module.exports = {
  activate,
  deactivate,
  themeData
};
