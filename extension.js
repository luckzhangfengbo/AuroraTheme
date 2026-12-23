const vscode = require('vscode');

// 与 package.json 中 contributes.themes 的 label 保持一致
const themeData = [
  { label: 'Rainbow', theme: 'Aurora Dark - Rainbow', description: 'Aurora purple base with vibrant syntax accents', type: 'dark' },
  { label: 'Cyber', theme: 'Aurora Dark - Cyber', description: 'Cyberpunk inspired theme with cyan accents', type: 'dark' },
  { label: 'Neon', theme: 'Aurora Dark - Neon', description: 'Vibrant neon colors on a deep violet background', type: 'dark' },
  { label: 'Matrix', theme: 'Aurora Dark - Matrix', description: 'Matrix-style green on a deep green-black base', type: 'dark' },
  { label: 'Code Pro', theme: 'Aurora Dark - Code Pro', description: 'Professional coding theme with clear contrast', type: 'dark' },
  { label: 'Midnight Coder', theme: 'Aurora Dark - Midnight Coder', description: 'Low-glare palette for late night coding', type: 'dark' },
  { label: 'One Dark', theme: 'Aurora Dark - One Dark', description: 'Classic Atom-inspired dark theme', type: 'dark' },
  { label: 'GitHub Dark', theme: 'Aurora Dark - GitHub', description: 'GitHub-style dark theme', type: 'dark' },
  { label: 'Back', theme: 'Aurora Dark - Back', description: 'Warm amber and orange accents on a dark slate base', type: 'dark' },
  { label: 'High Contrast', theme: 'Aurora Dark - High Contrast', description: 'Maximum contrast for low-vision and bright screens', type: 'dark' },
  { label: 'Colorblind', theme: 'Aurora Dark - Colorblind', description: 'Okabe-Ito colorblind-friendly syntax palette', type: 'dark' },
  { label: 'Bright', theme: 'Aurora Bright - Refresh', description: 'Crisp bright theme with blue accents', type: 'light' },
  { label: 'White', theme: 'Aurora Light - White', description: 'Clean white theme with warm brown text', type: 'light' },
  { label: 'Solarized Light', theme: 'Aurora Light - Solarized', description: 'Solarized inspired light theme', type: 'light' },
  { label: 'Pastel Light', theme: 'Aurora Light - Pastel', description: 'Soft pastel colors on a light background', type: 'light' }
];

const CATEGORY_LABELS = {
  dark: 'Dark Themes',
  light: 'Light Themes'
};

class ThemeCategory extends vscode.TreeItem {
  constructor(type) {
    super(CATEGORY_LABELS[type], vscode.TreeItemCollapsibleState.Collapsed);
    this.themeType = type;
    this.contextValue = 'themeCategory';
    this.iconPath = new vscode.ThemeIcon(type === 'dark' ? 'moon' : 'sun');
  }
}

class ThemeTreeItem extends vscode.TreeItem {
  constructor(theme, isActive) {
    super(theme.label, vscode.TreeItemCollapsibleState.None);
    this.theme = theme.theme;
    this.description = theme.description;
    this.tooltip = `${theme.theme}\n${theme.description}`;
    this.iconPath = new vscode.ThemeIcon(isActive ? 'check' : 'circle-outline');
    this.contextValue = isActive ? 'activeTheme' : 'inactiveTheme';
    this.command = {
      command: 'AuroraTheme.switchToTheme',
      title: 'Switch to Theme',
      arguments: [theme.theme]
    };
  }
}

class ThemeTreeDataProvider {
  constructor() {
    this._onDidChangeTreeData = new vscode.EventEmitter();
    this.onDidChangeTreeData = this._onDidChangeTreeData.event;
    this.categories = {
      dark: new ThemeCategory('dark'),
      light: new ThemeCategory('light')
    };
  }

  refresh() {
    this._onDidChangeTreeData.fire();
  }

  getTreeItem(element) {
    return element;
  }

  getChildren(element) {
    if (!element) {
      return [this.categories.dark, this.categories.light];
    }
    if (element.contextValue === 'themeCategory') {
      const currentTheme = vscode.workspace.getConfiguration('workbench').get('colorTheme');
      return themeData
        .filter(theme => theme.type === element.themeType)
        .map(theme => new ThemeTreeItem(theme, theme.theme === currentTheme));
    }
    return [];
  }
}

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {
  const treeDataProvider = new ThemeTreeDataProvider();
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
      vscode.window.showErrorMessage(`Aurora Theme: Failed to switch theme: ${error.message}`);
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
      await config.update('window.autoDetectColorScheme', true, vscode.ConfigurationTarget.Global);
      await config.update('workbench.preferredDarkColorTheme', 'Aurora Dark - Rainbow', vscode.ConfigurationTarget.Global);
      await config.update('workbench.preferredLightColorTheme', 'Aurora Bright - Refresh', vscode.ConfigurationTarget.Global);
      vscode.window.showInformationMessage(
        'Aurora Theme: Now following system dark/light mode (Rainbow for dark, Bright for light).'
      );
    } catch (error) {
      vscode.window.showErrorMessage(`Aurora Theme: Failed to enable auto switch: ${error.message}`);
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
