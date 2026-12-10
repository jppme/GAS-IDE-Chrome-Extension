[Built using AI]

# GAS IDE Chrome Extension

A lightweight, dependency-free Chrome/Chromium extension for the Google Apps Script IDE (`script.google.com`). It brings a full dark UI, a customizable Monaco editor theme, multi-file global search navigation, persistent server-side file sorting, pointer drag-and-drop file reordering, and custom code snippets.

## Project Structure

```text
.
├── 128.png         # Extension icon
├── embed.js        # All user settings, UI strings, theme colors, snippets & core logic
├── inject.js       # Base stylesheet injector and embed.js loader
└── manifest.json   # Chrome Extension Manifest V3
```

## Features Overview

* **Full Dark Mode & Custom Syntax Theme**: Styles the entire Apps Script interface (headers, toolbar, function selector dropdown, file/library/service lists, modals, sidebars, and Project History) alongside a customizable Monaco editor color scheme.
* **Persistent Server-Side File Sorting**: Replaces the native client-only alphabetical toggle with a `swap_vert` dropdown menu (**Sort A → Z**, **Sort Z → A**, **By type `.gs → .html`**) that saves the actual file order on Google's servers.
* **Drag-and-Drop Reordering**: Drag any movable file directly in the sidebar to reposition it on the server (`appsscript.json` stays fixed, as required by Apps Script). Press **`Esc`** at any time to cancel an active sort or move.
* **Global Multi-File Search**: Adds previous/next file navigation buttons and a file match counter to Monaco's Find/Replace widget, plus keyboard shortcuts:
  * **Next file match**: `Ctrl/Cmd + Alt + F`
  * **Previous file match**: `Ctrl/Cmd + Shift + F`
* **Autocomplete & Snippets**: Built-in and user-defined JavaScript/Apps Script code snippets.

## How to Customize Settings

Because this extension has no background scripts or popup overhead, all user-configurable constants live cleanly at the top of **`embed.js`**.

> **Quick Tip:** Whenever you edit `embed.js`, simply save the file and refresh (`F5`) your open Google Apps Script tab to apply changes immediately. You only need to click **Reload** on `chrome://extensions` if you edit `manifest.json` or `inject.js`.

### 1. UI Messages & Localization (`MONACO_MESSAGES`)

You can translate or customize every tooltip, menu item, drag badge, and status toast in **`MONACO_MESSAGES`** at the top of `embed.js`:

```javascript
const MONACO_MESSAGES = {
     // Toolbar & sidebar button tooltips
     SORT_FILES_BUTTON: 'Sort files on server',

     // Global search widget & keyboard actions
     FIND_NEXT_FILE: 'Find Next File',
     FIND_PREVIOUS_FILE: 'Find Previous File',
     PREVIOUS_FILE: 'Previous file',
     NEXT_FILE: 'Next file',
     CURRENT_TOTAL_FILES: 'Current/total files',

     // Sort dropdown menu options
     SORT_ASC_LABEL: 'Sort A → Z',
     SORT_ASC_HINT: 'Server',
     SORT_DESC_LABEL: 'Sort Z → A',
     SORT_DESC_HINT: 'Server',
     SORT_BY_TYPE_LABEL: 'By type (.gs → .html)',
     SORT_BY_TYPE_HINT: 'A → Z',

     // Drag & drop feedback
     DRAG_GHOST_LABEL: '⇅ {file}',

     // Sorting & moving status notifications
     NOT_ENOUGH_FILES: 'Not enough files to sort.',
     ALREADY_SORTED: 'Files are already in that order.',
     SORTING_PROGRESS: 'Sorting on server ({step}/{total}) · Esc to cancel',
     SORT_CANCELLED: 'Sorting cancelled.',
     SORT_SAVED: 'Order saved on server.',
     MOVING_PROGRESS: 'Moving "{file}" ({step}/{total}) · Esc to cancel',
     MOVE_CANCELLED: 'Move cancelled.',
     MOVE_SAVED: 'Position saved on server.',

     // Error notifications
     ERR_SORT_UNAVAILABLE: 'File reordering is unavailable in this project.',
     ERR_NO_MENU_BUTTON: 'File options button (⋮) not found.',
     ERR_MENU_TIMEOUT: 'Could not open file context menu.',
     ERR_MOVE_FAILED: 'Could not complete move ({reason}).'
};
```

#### Dynamic Placeholders

Keep the curly-brace placeholders intact when editing strings that display live progress or filenames:

* `{file}`: Target filename (e.g., `Code.gs`).
* `{step}` and `{total}`: Current step and total steps during server-side sorting or moving.
* `{reason}`: Internal error code when a move operation fails.

### 2. Pinned Files (`MONACO_PINNED_FILES`)

If you want specific files to always stay at the very top of your file list whenever you run an automatic sort (**A → Z**, **Z → A**, or **By type**), list their exact filenames (including extension) in **`MONACO_PINNED_FILES`**:

```javascript
const MONACO_PINNED_FILES = ['Main.gs', 'Config.gs'];
```

* Files in this array are kept at the top in the exact order you list them (if present in the project), while all remaining files are sorted normally underneath.
* Leave it as `[]` if you want all files sorted together.

### 3. General Editor & UI Options (`MONACO_DEFAULT_SETTINGS`)

Below `MONACO_PINNED_FILES` in `embed.js`, locate **`MONACO_DEFAULT_SETTINGS`**:

```javascript
const MONACO_DEFAULT_SETTINGS = {
     minimap: true,
     scrollBeyondLastLine: true,
     smoothScrolling: false,
     tabCompletion: true,
     wordWrap: false,
     definitionLinkOpensInPeek: true,
     injectStylesheet: true,
     hueRotate: 180
};
```

* **`minimap`** (`true` | `false`): Shows or hides the code overview minimap on the right side of the editor.
* **`scrollBeyondLastLine`** (`true` | `false`): Allows scrolling past the final line of code.
* **`smoothScrolling`** (`true` | `false`): Enables smooth animated scrolling.
* **`tabCompletion`** (`true` | `false`): Allows expanding autocomplete snippets using the `Tab` key.
* **`wordWrap`** (`true` | `false`): Wraps long lines to fit the editor viewport instead of scrolling horizontally.
* **`definitionLinkOpensInPeek`** (`true` | `false`): Opens symbol definitions in an inline peek widget when triggered.
* **`injectStylesheet`** (`true` | `false`): Enables dark mode styling across the surrounding Google Apps Script UI.
* **`hueRotate`** (`0`–`360`, default `180`): Adjusts the hue rotation (in degrees) applied to inverted menus, dialogs, and sidebars. Because dark mode uses `invert(1)`, `180` restores original accent colors (such as Google's blue buttons and icons).

*(Advanced: If you want to pass extra native Monaco options—such as `fontSize: 14` or `fontLigatures: true`—add them directly to the object inside `MONACO_SEARCH_API.editor.updateOptions({ ... })` in `applyMonacoOptions()`).*

### 4. Header, Toolbar, Dropdown & Sidebar Colors (`MONACO_HEADER_COLORS`)

To customize the colors of the top bar, editor action toolbar (`Run`, `Debug`, `Execution log`, etc.), function selector dropdown, injected sort icon (`swap_vert`), and sidebar lists (`Files`, `Libraries`, and `Services`), edit **`MONACO_HEADER_COLORS`** in `embed.js`:

```javascript
const MONACO_HEADER_COLORS = {
     background: '#0d1117',           // Top header bar background
     borderBottom: '#30363d',         // Divider line below the header
     titleAndText: '#e0e0e0',         // Project title & "Apps Script" label
     headerIcons: '#cfcfcf',          // Cloud status, share, help & Google apps icons
     extensionIcons: '#8b949e',       // Injected sort button (swap_vert) rendered color
     toolbarBackground: '#0d1117',    // Toolbar background (Undo, Redo, Save, Run, Debug, etc.)
     toolbarBorder: '#30363d',        // Divider line below the toolbar
     toolbarDivider: '#30363d',       // Vertical separators (|) between toolbar groups
     toolbarText: '#c9d1d9',          // Active toolbar text (Run, Debug, function selector, Execution log)
     toolbarIcons: '#c9d1d9',         // Active toolbar icons
     toolbarDisabled: '#484f58',      // Disabled toolbar controls (Undo/Redo/Save with no changes)
     toolbarActiveBg: '#1f6feb',      // Active toggle button background (e.g. Execution log open)
     toolbarActiveText: '#ffffff',    // Active toggle button text & icon color
     dropdownBackground: '#161b22',   // Function selector & listbox dropdown background
     dropdownBorder: '#30363d',       // Dropdown border color
     dropdownText: '#c9d1d9',         // Unselected dropdown option text
     dropdownHoverBg: '#21262d',      // Hovered dropdown option background
     dropdownSelectedBg: '#1f2937',   // Selected dropdown option background
     dropdownSelectedText: '#ffffff', // Selected dropdown option text & checkmark (✓) color
     fileListText: '#c9d1d9',         // Sidebar items text (Files, Libraries & Services)
     fileListSelectedBg: '#1f2937',   // Active/selected file background in sidebar
     fileListSelectedText: '#ffffff'  // Active/selected file text in sidebar
};
```

#### Color Properties Breakdown

* **Top Header & Sort Button**
  * `background` / `borderBottom`: Main header background and bottom border.
  * `titleAndText` / `headerIcons`: Project name text and right-hand Google action icons.
  * `extensionIcons`: Exact rendered hex color of the `#bas-sort-btn` (`swap_vert`) icon (automatically counter-inverted against the sidebar filter).
* **Editor Action Toolbar**
  * `toolbarBackground` / `toolbarBorder` / `toolbarDivider`: Toolbar background, bottom border, and vertical `|` group dividers.
  * `toolbarText` / `toolbarIcons`: Enabled button labels (`Run`, `Debug`, selected function, `Execution log`) and SVG/icon fills.
  * `toolbarDisabled`: Dimmed color for inactive controls (such as `Undo`, `Redo`, or `Save` when there are no unsaved changes) and dropdown scrollbar thumb.
  * `toolbarActiveBg` / `toolbarActiveText`: Pill background and label/icon color for pressed toggle buttons in the toolbar (such as `Execution log` when its bottom panel is open).
* **Function Selector & Listbox Dropdowns**
  * `dropdownBackground` / `dropdownBorder`: Popup menu container background and outer border.
  * `dropdownText` / `dropdownHoverBg`: Default text color for listed functions/options and hover highlight background.
  * `dropdownSelectedBg` / `dropdownSelectedText`: Highlight background, text color, and leading checkmark (`✓`) color for the currently active function/option.
* **Sidebar Lists (`Files`, `Libraries` & `Services`)**
  * `fileListText`: Text and action icon (`⋮`) color for unselected files as well as added entries under `Libraries` and `Services`.
  * `fileListSelectedBg` / `fileListSelectedText`: Highlight background and text/icon color for the currently active file.

If you also want to restyle the floating **sort dropdown menu**, **drag ghost badge**, **drop indicator line**, or **status toast**, their CSS rules live cleanly in **`inject.js`** under `#bas-sort-dropdown`, `#bas-drag-ghost`, `#bas-drop-indicator`, and `#bas-sort-status`.

### 5. Editor Color Theme (`MONACO_DEFAULT_USER_THEME`)

To customize code editor colors and syntax highlighting, edit **`MONACO_DEFAULT_USER_THEME`** in `embed.js`:

```javascript
const MONACO_DEFAULT_USER_THEME = {
     "base": "vs-dark",
     "colors": {
          "editor.background": "#000000",
          "editor.foreground": "#D4D4D4",
          "editor.lineHighlightBackground": "#161616",
          "editor.selectionBackground": "#3A3D41",
          "editor.selectionHighlightBorder": "#ADD6FF26",
          "editorIndentGuide.background": "#707070"
     },
     "inherit": true,
     "rules": [
          { "background": "0A0A0A", "foreground": "9CDCFE", "token": "" },
          { "foreground": "608B4E", "token": "comment" },
          { "foreground": "CE9178", "token": "string" },
          { "foreground": "569CD6", "token": "keyword" }
          // ... additional token rules
     ]
};
```

#### A. Editor UI Colors (`"colors"`)

Uses standard hex color strings **with a leading `#`** (supports 8-digit hex alpha transparency like `#ADD6FF26`). Useful keys include:

* `"editor.background"`: Main code background.
* `"editor.foreground"`: Default text color.
* `"editor.lineHighlightBackground"`: Background of the active cursor line.
* `"editor.selectionBackground"`: Selected text highlight color.
* `"editorCursor.foreground"`: Caret/cursor color (add if desired).
* `"editorLineNumber.foreground"`: Gutter line numbers color (add if desired).
* `"editorIndentGuide.background"`: Vertical indentation guide lines.

#### B. Syntax Highlighting (`"rules"`)

Controls how language tokens are colored and styled.

> **Important Formatting Rule:** Unlike `"colors"`, hex codes inside `"rules"` **must NOT include `#`** (write `"569CD6"`, not `"#569CD6"`).

Each rule object supports:

* **`"token"`**: Token identifier. Common tokens in Apps Script (`.gs`) and `.html` files include:
  * `"comment"`: Line and block comments (`//`, `/* ... */`).
  * `"string"`: String literals (`'...'`, `"..."`, `` `...` ``).
  * `"keyword"`: Reserved words (`function`, `const`, `let`, `return`, `if`, `async`, etc.).
  * `"number"` / `"number.hex"`: Numeric literals.
  * `"regexp"`: Regular expressions.
  * `"type"`: Types and classes.
  * `"variable"` / `"variable.parameter"`: Variables and function parameters.
  * `"delimiter"`: Brackets, parentheses, commas, and semicolons.
  * `"tag"` / `"attribute.name"` / `"attribute.value"`: HTML tags and attributes.
* **`"foreground"`**: Text hex color without `#`.
* **`"background"`** *(optional)*: Token background hex color without `#`.
* **`"fontStyle"`** *(optional)*: `"italic"`, `"bold"`, `"underline"`, or space-separated combinations like `"italic bold"`.

### 6. Custom Code Snippets (`MONACO_DEFAULT_USER_SNIPPETS`)

Built-in JavaScript snippets live in `MONACO_DEFAULT_SNIPPETS`. Right below that list in `embed.js`, you will find **`MONACO_DEFAULT_USER_SNIPPETS`**, where you can add your own custom Apps Script shortcuts separately (and you can also delete any built-in entries from `MONACO_DEFAULT_SNIPPETS` that you don't use):

```javascript
const MONACO_DEFAULT_USER_SNIPPETS = [
     {
          label: 'ssactive',
          detail: 'Get active Spreadsheet & sheet',
          insertText: 'const ss = SpreadsheetApp.getActiveSpreadsheet();\nconst sheet = ss.getSheetByName(\'${1:Sheet1}\');\n${0}'
     },
     {
          label: 'fetchjson',
          detail: 'UrlFetchApp POST JSON request',
          insertText: 'const options = {\n\tmethod: \'post\',\n\tcontentType: \'application/json\',\n\tpayload: JSON.stringify(${1:data}),\n\tmuteHttpExceptions: true\n};\nconst response = UrlFetchApp.fetch(\'${2:url}\', options);\nconst result = JSON.parse(response.getContentText());\n${0}',
          documentation: 'Sends an HTTP POST request with a JSON payload using UrlFetchApp.'
     }
];
```

#### Snippet Properties

* **`label`**: Trigger word typed in the editor to summon the snippet.
* **`detail`**: Short label shown on the right side of the autocomplete popup.
* **`insertText`**: Expanded code template using VS Code / Monaco snippet syntax:
  * Use `\n` for line breaks and `\t` for indentation tabs.
  * `${1:defaultValue}`, `${2:nextValue}`, etc., define cursor tabstops when pressing **`Tab`**. Reusing the same index updates all matching placeholders simultaneously.
  * `${0}` marks the final cursor position.
* **`documentation`** *(optional)*: Markdown description shown in the suggestion details pane. If omitted, a code preview is generated automatically.

## Installation

1. Open `chrome://extensions` in your Chromium-based browser.
2. Enable **Developer mode** in the top-right corner.
3. Click **Load unpacked** and select the folder containing `manifest.json`, `embed.js`, `inject.js`, and `128.png`.
