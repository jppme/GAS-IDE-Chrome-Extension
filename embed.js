// ============================================================================
// USER-CUSTOMIZABLE UI MESSAGES
// ============================================================================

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

// ============================================================================
// USER SETTINGS, THEME & SNIPPETS
// ============================================================================

// Optional: files that will always stay at the top when auto-sorting (e.g. ['Code.gs'])
const MONACO_PINNED_FILES = [];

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
          { "foreground": "f44747", "token": "invalid" },
          { "fontStyle": "italic", "token": "emphasis" },
          { "fontStyle": "bold", "token": "strong" },
          { "foreground": "74B0DF", "token": "variable" },
          { "foreground": "4864AA", "token": "variable.predefined" },
          { "foreground": "9CDCFE", "token": "variable.parameter" },
          { "foreground": "569CD6", "token": "constant" },
          { "foreground": "608B4E", "token": "comment" },
          { "foreground": "B5CEA8", "token": "number" },
          { "foreground": "5BB498", "token": "number.hex" },
          { "foreground": "B46695", "token": "regexp" },
          { "foreground": "cc6666", "token": "annotation" },
          { "foreground": "3DC9B0", "token": "type" },
          { "foreground": "DCDCDC", "token": "delimiter" },
          { "foreground": "808080", "token": "delimiter.html" },
          { "foreground": "808080", "token": "delimiter.xml" },
          { "foreground": "569CD6", "token": "tag" },
          { "foreground": "4F76AC", "token": "tag.id.pug" },
          { "foreground": "4F76AC", "token": "tag.class.pug" },
          { "foreground": "A79873", "token": "meta.scss" },
          { "foreground": "CE9178", "token": "meta.tag" },
          { "foreground": "DD6A6F", "token": "metatag" },
          { "foreground": "9CDCFE", "token": "metatag.content.html" },
          { "foreground": "569CD6", "token": "metatag.html" },
          { "foreground": "569CD6", "token": "metatag.xml" },
          { "fontStyle": "bold", "token": "metatag.php" },
          { "foreground": "9CDCFE", "token": "key" },
          { "foreground": "9CDCFE", "token": "string.key.json" },
          { "foreground": "CE9178", "token": "string.value.json" },
          { "foreground": "9CDCFE", "token": "attribute.name" },
          { "foreground": "CE9178", "token": "attribute.value" },
          { "foreground": "B5CEA8", "token": "attribute.value.number.css" },
          { "foreground": "B5CEA8", "token": "attribute.value.unit.css" },
          { "foreground": "D4D4D4", "token": "attribute.value.hex.css" },
          { "foreground": "CE9178", "token": "string" },
          { "foreground": "FF0000", "token": "string.sql" },
          { "foreground": "569CD6", "token": "keyword" },
          { "foreground": "C586C0", "token": "keyword.flow" },
          { "foreground": "CE9178", "token": "keyword.json" },
          { "foreground": "569CD6", "token": "keyword.flow.scss" },
          { "foreground": "909090", "token": "operator.scss" },
          { "foreground": "778899", "token": "operator.sql" },
          { "foreground": "909090", "token": "operator.swift" },
          { "foreground": "FF00FF", "token": "predefined.sql" }
     ]
};

const MONACO_DEFAULT_SNIPPETS = [
     { label: 'for', detail: 'For Loop', insertText: 'for (let ${1:index} = 0; ${1:index} < ${2:array}.length; ${1:index}++) {\n\tconst ${3:element} = ${2:array}[${1:index}];\n\t${0}\n}' },
     { label: 'forbackward', detail: 'For Loop Backward', insertText: 'for (let ${1:index} = ${2:array}.length - 1; ${1:index} >= 0; ${1:index}--) {\n\tconst ${3:element} = ${2:array}[${1:index}];\n\t${0}\n}' },
     { label: 'forof', detail: 'For-Of Loop', insertText: 'for (const ${1:iterator} of ${2:array}) {\n\t${0}\n}' },
     { label: 'forin', detail: 'For-In Loop', insertText: 'for (const ${1:key} in ${2:object}) {\n\tconst ${3:element} = ${2:object}[${1:key}];\n\t${0}\n}' },
     { label: 'forEach', detail: 'For-Each Loop', insertText: '${1:array}.forEach(${2:element} => {\n\t${0}\n});' },
     { label: 'map', detail: 'Map Loop', insertText: '${1:array}.map(${2:element} => {\n\treturn ${2:element}${0}\n});' },
     { label: 'switch', detail: 'Switch Statement', insertText: 'switch (${1:expr}) {\n\tcase ${2:value}:\n\t\t${0}\n\t\tbreak;\n\n\tdefault:\n\t\tbreak;\n}' },
     { label: 'function', detail: 'Function Statement', insertText: 'function ${1:name}(${2:params}) {\n\t${0}\n}' },
     { label: 'if', detail: 'If Statement', insertText: 'if (${1:condition}) {\n\t${0}\n}' },
     { label: 'ifelse', detail: 'If-Else Statement', insertText: 'if (${1:condition}) {\n\t${0}\n} else {\n\t\n}' },
     { label: 'while', detail: 'While Statement', insertText: 'while (${1:condition}) {\n\t${0}\n}' },
     { label: 'dowhile', detail: 'Do-While Statement', insertText: 'do {\n\t${0}\n} while (${1:condition});' },
     { label: 'trycatch', detail: 'Try-Catch Statement', insertText: 'try {\n\t${0}\n} catch (${1:error}) {\n\t\n}' },
     { label: 'trycatchfinally', detail: 'Try-Catch-Finally Statement', insertText: 'try {\n\t${0}\n} catch (${1:error}) {\n\t\n} finally {\n\t\n}' },
     { label: 'log', detail: 'Log to the console', insertText: 'console.log($1);' },
     { label: 'time', detail: 'Log the elapsed time to the console', insertText: 'console.time(${1:label});\n$0\nconsole.timeEnd(${1:label});' },
     { label: 'todo', detail: 'To-Do', insertText: '// TODO: ${1}' },
     { label: 'comment', detail: 'Comment', insertText: '/**\n * ${1}\n */' },
     { label: 'reduce', detail: 'Array reducer', insertText: '${1:array}.reduce((${2:previousItem}, ${3:currentItem}) => {\n\t${0}\n\treturn ${2:previousItem}\n}, ${4:initialValue});' },
     { label: 'filter', detail: 'Filter Loop', insertText: '${1:array}.filter(${2:element} => {\n\treturn ${2:element}${0}\n});' },
     { label: 'find', detail: 'Find Loop', insertText: '${1:array}.find(${2:element} => {\n\treturn ${2:element}${0}\n});' },
     { label: 'findindex', detail: 'Find-Index Loop', insertText: '${1:array}.findIndex(${2:element} => {\n\treturn ${2:element}${0}\n});' }
];

const MONACO_DEFAULT_USER_SNIPPETS = [];

// ============================================================================
// INTERNAL STATE & CORE LOGIC
// ============================================================================

let MONACO_SEARCH_API = null;
let MONACO_SNIPPETS_PROVIDER = null;
let MONACO_INJECTED_EDITOR = null;
let MONACO_EDITOR_DISPOSABLES = [];
let basBtnRetryTimer = null;
let basLastBtnAttempt = 0;

const BAS_SORT_STATE = {
     running: false,
     cancelled: false
};

const BAS_DRAG_STATE = {
     session: null,
     rafId: null,
     suppressClickUntil: 0
};

function formatMessage(template, params = {}) {
     return String(template).replace(/\{(\w+)\}/g, (_, key) =>
          params[key] !== undefined ? params[key] : `{${key}}`
     );
}

function debounce(func, ms) {
     let timeout;
     return function () {
          clearTimeout(timeout);
          timeout = setTimeout(() => func.apply(this, arguments), ms);
     };
}


class EditorGlobalSearchApi {
     constructor(monacoEditorInstance) {
          this.editor = monacoEditorInstance;
          this.controller = monacoEditorInstance.getContribution("editor.contrib.findController");
          this.state = this.controller?.getState();
          this._numResultDiv = null;
          this.debounceSearch = debounce(updateGlobalSearchResult, 250);
     }

     subscribe(fn) {
          return this.state?.onFindReplaceStateChange(fn) || null;
     }

     get searchParams() {
          return {
               searchString: this.state.searchString,
               isRegex: this.state.isRegex,
               matchCase: this.state.matchCase,
               wholeWord: this.state.wholeWord ? '`~!@#$%^&*()-=+[{]}\\|;:\'",.<>/?' : null
          };
     }

     get numResultDiv() {
          if (!this._numResultDiv || !this._numResultDiv.isConnected) {
               this._numResultDiv = insertDivToReplacePart();
          }
          return this._numResultDiv;
     }
}


function disposeEditorListeners() {
     MONACO_EDITOR_DISPOSABLES.forEach(disposable => {
          try {
               disposable?.dispose?.();
          } catch (e) { }
     });
     MONACO_EDITOR_DISPOSABLES = [];
}

function setupEditorInstance(editor) {
     disposeEditorListeners();
     MONACO_INJECTED_EDITOR = editor;
     MONACO_SEARCH_API = new EditorGlobalSearchApi(editor);

     if (MONACO_SEARCH_API.controller) {
          const stateSub = MONACO_SEARCH_API.subscribe(globalSearchHook);
          if (stateSub) {
               MONACO_EDITOR_DISPOSABLES.push(stateSub);
          }

          const keyF = window.monaco.KeyCode.KeyF ?? window.monaco.KeyCode.KEY_F;
          const nextAction = editor.addAction({
               id: 'find-next-file',
               label: MONACO_MESSAGES.FIND_NEXT_FILE,
               keybindings: [window.monaco.KeyMod.CtrlCmd | window.monaco.KeyMod.Alt | keyF],
               run: () => updateGlobalSearchResult({}, 'next')
          });
          const prevAction = editor.addAction({
               id: 'find-previous-file',
               label: MONACO_MESSAGES.FIND_PREVIOUS_FILE,
               keybindings: [window.monaco.KeyMod.CtrlCmd | window.monaco.KeyMod.Shift | keyF],
               run: () => updateGlobalSearchResult({}, 'previous')
          });
          MONACO_EDITOR_DISPOSABLES.push(nextAction, prevAction);
     }

     applyMonacoOptions();
     updateSuggestions();
}

function ensureSortButtonMounted() {
     if (document.getElementById('bas-sort-btn')) {
          return;
     }
     const now = Date.now();
     if (now - basLastBtnAttempt < 120) {
          if (!basBtnRetryTimer) {
               basBtnRetryTimer = setTimeout(() => {
                    basBtnRetryTimer = null;
                    insertButtons();
               }, 140);
          }
          return;
     }
     basLastBtnAttempt = now;
     insertButtons();
}

const MONACO_OBSERVER2 = new MutationObserver(() => {
     if (BAS_SORT_STATE.running) {
          return;
     }
     const editor = window.jsWireMonacoEditor;
     const currentTheme = editor?._themeService?._theme?.themeName;
     if (!editor || !window.monaco || !currentTheme) {
          return;
     }

     const editorChanged = editor !== MONACO_INJECTED_EDITOR;
     const themeReset = currentTheme !== 'custom';
     const sortBtnMissing = !document.getElementById('bas-sort-btn');

     if (!editorChanged && !themeReset && !sortBtnMissing) {
          return;
     }

     const codeEl = document.querySelector('div[role="code"]');
     if (!codeEl || codeEl.offsetWidth === 0) {
          return;
     }

     if (editorChanged) {
          setupEditorInstance(editor);
     }
     if (editorChanged || themeReset) {
          applyCustomTheme();
          applyStylesheet();
     }
     if (editorChanged || sortBtnMissing) {
          ensureSortButtonMounted();
     }
});

MONACO_OBSERVER2.observe(document.body, {
     childList: true,
     subtree: true
});


function applyCustomTheme() {
     if (!window.monaco) {
          return;
     }
     window.monaco.editor.defineTheme('custom', MONACO_DEFAULT_USER_THEME);
     window.monaco.editor.setTheme('custom');
}

function applyMonacoOptions() {
     MONACO_SEARCH_API.editor.updateOptions({
          minimap: { enabled: MONACO_DEFAULT_SETTINGS.minimap },
          scrollBeyondLastLine: MONACO_DEFAULT_SETTINGS.scrollBeyondLastLine,
          smoothScrolling: MONACO_DEFAULT_SETTINGS.smoothScrolling,
          tabCompletion: MONACO_DEFAULT_SETTINGS.tabCompletion ? 'on' : 'off',
          wordWrap: MONACO_DEFAULT_SETTINGS.wordWrap ? 'on' : 'off',
          definitionLinkOpensInPeek: MONACO_DEFAULT_SETTINGS.definitionLinkOpensInPeek
     });

     const editorService = MONACO_SEARCH_API.editor._codeEditorService;
     if (editorService && !editorService._basPatched) {
          const openEditorBase = editorService.openCodeEditor.bind(editorService);
          editorService.openCodeEditor = async (input, source) => {
               const result = await openEditorBase(input, source);
               if (result === null) {
                    const model = window.monaco.editor.getModel(input.resource);
                    if (model) {
                         MONACO_SEARCH_API.editor.setModel(model);
                         MONACO_SEARCH_API.editor.revealRangeInCenter(input.options.selection);
                         MONACO_SEARCH_API.editor.setSelection(input.options.selection);
                    }
               }
               return result;
          };
          editorService._basPatched = true;
     }
}

applyStylesheet();

function applyStylesheet() {
     const currentStyleSheet = document.getElementById("bas-monaco-css");
     if (!currentStyleSheet) {
          return;
     }

     if (!window.location.pathname.includes('/projects/') || !MONACO_DEFAULT_SETTINGS.injectStylesheet) {
          currentStyleSheet.textContent = '';
          return;
     }

     const invertedContainers = '[aria-modal="true"], [aria-modal="true"] *, [role="dialog"], [role="dialog"] *, .g3VIld, .g3VIld *, [role="complementary"], [role="complementary"] *, div[role="menu"], div[role="menu"] *, .vL6DV, .vL6DV *, .vZzXQ, .vZzXQ *, .awn63d, .awn63d *, .ZBGfLd, .ZBGfLd *, .N3bjuf, .N3bjuf *, .td5WLe, .td5WLe *, .hmN6tf, .hmN6tf *, .OaLLmb, .OaLLmb *, .wNGeMc, .wNGeMc *';

     const activeToolbarBtn = ':is(button, [role="button"]):is(.kPlv1, .KKjvXb, [aria-pressed="true"], [aria-checked="true"], [aria-selected="true"], [jsname="mCW24e"][aria-label*="Close" i], [jsname="mCW24e"][aria-label*="Cerrar" i], [aria-expanded="true"]:not([aria-haspopup]):not([role="combobox"]):not([role="listbox"]))';

     const popupExcl = `.monaco-editor *, .monaco-list, .monaco-aria-container *, .ZHQ5U *, .GLLFQe *, div[style*="min-width: 225px"] *, ${invertedContainers}`;
     const popupListCore = ':is([role="listbox"]:not([role="combobox"]):not([aria-haspopup]), ul[role="menu"])';
     const fileTreeGuard = ':not(:has(div[title="appsscript.json"])):not(:has(div[title$=".gs"])):not(:has(div[title$=".html"]))';

     const popupDropdownList = `${popupListCore}:not(:where(${popupExcl}))${fileTreeGuard}`;
     const popupDropdownSurface = `:is(div:has(> ${popupListCore}), div:has(> div > ${popupListCore})):not(:where([jsslot], .yggLIc, .voS0mf, .xifBgf, ${popupExcl})):not(:has([role="combobox"])):not(:has(header)):not(:has(.monaco-editor)):not(:has(#bas-sort-btn))${fileTreeGuard}`;

     const sidebarFileItem = `div[jsslot] ul[role="listbox"]:not(:where(${invertedContainers})) li[role="option"]`;
     const sidebarSectionBody = `.GLLFQe:not(:where(${invertedContainers})) > :not(:first-child)`;
     const sidebarTree = `div[style*="min-width: 225px"]:not(:where(${invertedContainers}))`;

     currentStyleSheet.textContent = `
.voS0mf, .xifBgf {
     background-color: ${MONACO_HEADER_COLORS.toolbarBackground} !important;
     border-bottom: 1px ${MONACO_HEADER_COLORS.toolbarBorder} solid !important;
}

.ZHQ5U, .GLLFQe:not(:first-child) {
     border-top: 1px ${MONACO_HEADER_COLORS.toolbarBorder} solid !important;
}

body {
     background: #080808;
}

.AVdUn {
     color: #cfcfcf !important;
}

:not(.UeVsd) > .dxw0vf:not(:where(${invertedContainers})) {
     color: ${MONACO_HEADER_COLORS.fileListText};
}

.z9lUof,
.Y7MQLd {
     background: #F7F7F7 !important;
}

.ry3kXd:not(.yggLIc *) {
     color: white !important;
}

.yggLIc::after {
     border-right: 1px ${MONACO_HEADER_COLORS.toolbarDivider} solid !important;
}

.yggLIc :is(.LjDxcd, .ry3kXd) {
     filter: none !important;
}

.yggLIc :is(button, [role="button"], [role="combobox"], span, div, i):not(:where(:disabled, :disabled *, [aria-disabled="true"], [aria-disabled="true"] *, .kPlv1, .kPlv1 *, .KKjvXb, .KKjvXb *, [aria-pressed="true"], [aria-pressed="true"] *, [role="menu"], [role="menu"] *, [role="tooltip"], [role="tooltip"] *, [role="listbox"]:not([role="combobox"]), [role="listbox"]:not([role="combobox"]) *, [role="option"], [role="option"] *, .VfPpkd-xl07Ob, .VfPpkd-xl07Ob *, .ncFHed, .ncFHed *)) {
     color: ${MONACO_HEADER_COLORS.toolbarText} !important;
}

.yggLIc :is(svg, path:not([fill="none"]), polygon:not([fill="none"])):not(:where(:disabled *, [aria-disabled="true"] *, .kPlv1 *, .KKjvXb *, [aria-pressed="true"] *, [role="menu"] *, [role="tooltip"] *, [role="listbox"]:not([role="combobox"]) *, [role="option"] *, .VfPpkd-xl07Ob *, .ncFHed *)) {
     fill: ${MONACO_HEADER_COLORS.toolbarIcons} !important;
}

.yggLIc :is(button:disabled, [aria-disabled="true"]):not([role="tooltip"]),
.yggLIc :is(button:disabled, [aria-disabled="true"]) :is(span, div, i, svg, path:not([fill="none"]), polygon:not([fill="none"])):not([role="tooltip"]):not([role="tooltip"] *) {
     color: ${MONACO_HEADER_COLORS.toolbarDisabled} !important;
     fill: ${MONACO_HEADER_COLORS.toolbarDisabled} !important;
     opacity: 1 !important;
}

.yggLIc ${activeToolbarBtn} {
     background-color: ${MONACO_HEADER_COLORS.toolbarActiveBg} !important;
     color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
     border-radius: var(--gm3-button-text-container-shape, 9999px);
     --gm3-button-text-container-color: ${MONACO_HEADER_COLORS.toolbarActiveBg} !important;
     --gm3-button-tonal-container-color: ${MONACO_HEADER_COLORS.toolbarActiveBg} !important;
     --gm3-button-text-label-text-color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
     --gm3-button-text-hover-label-text-color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
     --gm3-button-text-focus-label-text-color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
     --gm3-button-text-pressed-label-text-color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
     --gm3-button-text-icon-color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
}

.yggLIc ${activeToolbarBtn}::before,
.yggLIc ${activeToolbarBtn}::after,
.yggLIc ${activeToolbarBtn} :is(.XjoK4b, .mUIrbf-UHGRz) {
     background: transparent !important;
     background-color: transparent !important;
}

.yggLIc ${activeToolbarBtn} :is(span, div, i):not([role="tooltip"]):not([role="tooltip"] *) {
     background-color: transparent !important;
     color: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
}

.yggLIc ${activeToolbarBtn} :is(svg, path:not([fill="none"]), polygon:not([fill="none"])):not([role="tooltip"] *) {
     fill: ${MONACO_HEADER_COLORS.toolbarActiveText} !important;
}

${popupDropdownSurface},
${popupDropdownList} {
     filter: none !important;
     background-color: ${MONACO_HEADER_COLORS.dropdownBackground} !important;
     color: ${MONACO_HEADER_COLORS.dropdownText} !important;
     color-scheme: dark !important;
     scrollbar-color: ${MONACO_HEADER_COLORS.toolbarDisabled} ${MONACO_HEADER_COLORS.dropdownBackground};
     --gm3-menu-container-color: ${MONACO_HEADER_COLORS.dropdownBackground} !important;
     --gm3-select-shared-menu-container-color: ${MONACO_HEADER_COLORS.dropdownBackground} !important;
     --gm3-menu-list-item-label-text-color: ${MONACO_HEADER_COLORS.dropdownText} !important;
     --gm3-menu-list-item-hover-label-text-color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
     --gm3-menu-list-item-focus-label-text-color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
     --gm3-menu-list-item-hover-state-layer-color: ${MONACO_HEADER_COLORS.dropdownHoverBg} !important;
     --gm3-menu-list-item-focus-state-layer-color: ${MONACO_HEADER_COLORS.dropdownHoverBg} !important;
     --gm3-menu-list-item-selected-container-color: ${MONACO_HEADER_COLORS.dropdownSelectedBg} !important;
     --gm3-select-shared-menu-list-item-selected-container-color: ${MONACO_HEADER_COLORS.dropdownSelectedBg} !important;
     --gm3-menu-list-item-selected-label-text-color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
     --gm3-menu-list-item-with-leading-icon-leading-icon-color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
     --gm3-menu-list-item-selected-with-leading-icon-leading-icon-color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
}

${popupDropdownSurface} {
     border: 1px solid ${MONACO_HEADER_COLORS.dropdownBorder} !important;
}

${popupDropdownList} :is([role="option"], [role="menuitem"], [role="menuitemradio"], li) {
     filter: none !important;
     color: ${MONACO_HEADER_COLORS.dropdownText} !important;
}

${popupDropdownList} :is([role="option"][aria-selected="false"], [role="menuitem"]:not([aria-checked="true"]), [role="menuitemradio"]:not([aria-checked="true"])) {
     background-color: transparent !important;
}

${popupDropdownList} :is([role="option"], [role="menuitem"], [role="menuitemradio"], li) :is(span, div):not([role="tooltip"]) {
     background-color: transparent !important;
     color: inherit !important;
}

${popupDropdownList} :is([role="option"], [role="menuitem"], [role="menuitemradio"], li) :is(svg, path:not([fill="none"]), polygon:not([fill="none"])) {
     fill: currentColor !important;
}

${popupDropdownList} :is([role="option"], [role="menuitem"], [role="menuitemradio"], li):not([aria-selected="true"]):not([aria-checked="true"]):hover {
     background-color: ${MONACO_HEADER_COLORS.dropdownHoverBg} !important;
}

${popupDropdownList} :is([role="option"], [role="menuitem"], [role="menuitemradio"], li):is([aria-selected="true"], [aria-checked="true"], [data-selected="true"], .mdc-deprecated-list-item--selected, .VfPpkd-StrnGf-rymPhb-ibnC6b-OWXEXe-gk6SMd) {
     background-color: ${MONACO_HEADER_COLORS.dropdownSelectedBg} !important;
     color: ${MONACO_HEADER_COLORS.dropdownSelectedText} !important;
}

${sidebarFileItem} {
     filter: none !important;
     background-color: transparent !important;
}

${sidebarFileItem}:not([aria-selected="true"]):not(.UeVsd):hover {
     background-color: rgba(255, 255, 255, 0.06) !important;
}

${sidebarFileItem} :is(div, span):not(.google-material-icons):not(.material-icons):not([role="tooltip"]):not([role="tooltip"] *),
${sidebarFileItem} :is(button, [role="button"]) :is(i, .google-material-icons, .material-icons) {
     color: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarFileItem} :is(button, [role="button"]) :is(svg, path:not([fill="none"])) {
     fill: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarFileItem}:is([aria-selected="true"], .UeVsd) {
     background-color: ${MONACO_HEADER_COLORS.fileListSelectedBg} !important;
}

${sidebarFileItem}:is([aria-selected="true"], .UeVsd) :is(div, span):not(.google-material-icons):not(.material-icons):not([role="tooltip"]):not([role="tooltip"] *),
${sidebarFileItem}:is([aria-selected="true"], .UeVsd) :is(button, [role="button"]) :is(i, .google-material-icons, .material-icons) {
     color: ${MONACO_HEADER_COLORS.fileListSelectedText} !important;
}

${sidebarFileItem}:is([aria-selected="true"], .UeVsd) :is(button, [role="button"]) :is(svg, path:not([fill="none"])) {
     fill: ${MONACO_HEADER_COLORS.fileListSelectedText} !important;
}

${sidebarSectionBody},
${sidebarTree} :is(ul:not([role="listbox"]), [role="list"]) {
     filter: none !important;
     color: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarSectionBody} :is(ul, li, div, span, a, p, button, [role="listitem"], [role="option"], [role="button"]):not(:where(.google-material-icons, .material-icons, ${invertedContainers}, [role="tooltip"], [role="tooltip"] *)),
${sidebarTree} :is(li, [role="listitem"]):not([aria-selected="true"]):not(.UeVsd) :is(div, span, a, p):not([role="tooltip"]):not([role="tooltip"] *) {
     color: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarSectionBody} :is(i, .google-material-icons, .material-icons):not([role="menu"] *):not([role="tooltip"] *) {
     color: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarSectionBody} :is(svg, path:not([fill="none"])):not([role="menu"] *):not([role="tooltip"] *) {
     fill: ${MONACO_HEADER_COLORS.fileListText} !important;
}

${sidebarSectionBody} :is(li, [role="listitem"], [role="option"]):hover,
${sidebarTree} :is(li, [role="listitem"]):not([aria-selected="true"]):not(.UeVsd):hover {
     background-color: rgba(255, 255, 255, 0.06) !important;
}

:is([aria-modal="true"], [role="dialog"], .g3VIld) ul[role="listbox"]:not(.ry3kXd *) li[role="option"] {
     filter: none !important;
     color: #202124 !important;
}

:is([aria-modal="true"], [role="dialog"], .g3VIld) ul[role="listbox"]:not(.ry3kXd *) li[role="option"] :is(span, div):not(.google-material-icons):not(.material-icons):not([role="tooltip"]):not([role="tooltip"] *) {
     color: inherit !important;
}

:is([aria-modal="true"], [role="dialog"], .g3VIld) ul[role="listbox"]:not(.ry3kXd *) li[role="option"]:not([aria-selected="true"]):not([aria-checked="true"]):not(.UeVsd):hover {
     background-color: #e8eaed !important;
}

:is([aria-modal="true"], [role="dialog"], .g3VIld) ul[role="listbox"]:not(.ry3kXd *) li[role="option"]:is([aria-selected="true"], [aria-checked="true"], .UeVsd) {
     background-color: #d3e3fd !important;
     color: #080808 !important;
}

header:not([role="complementary"] *):not([role="dialog"] *):not([aria-modal="true"] *) {
     background: ${MONACO_HEADER_COLORS.background} !important;
     border-bottom: 1px ${MONACO_HEADER_COLORS.borderBottom} solid !important;
}

header:not([role="complementary"] *):not([role="dialog"] *):not([aria-modal="true"] *) :is(span, div, a, button, input):not(.google-material-icons):not(.material-icons):not(.VfPpkd-LgbsSe):not(.VfPpkd-LgbsSe *):not([role="menu"] *):not([aria-modal="true"] *) {
     color: ${MONACO_HEADER_COLORS.titleAndText} !important;
}

header:not([role="complementary"] *):not([role="dialog"] *):not([aria-modal="true"] *) :is(i, .google-material-icons, .material-icons):not(.VfPpkd-LgbsSe):not(.VfPpkd-LgbsSe *):not([role="menu"] *):not([aria-modal="true"] *) {
     color: ${MONACO_HEADER_COLORS.headerIcons} !important;
}

header:not([role="complementary"] *):not([role="dialog"] *):not([aria-modal="true"] *) svg:not(.VfPpkd-LgbsSe *):not([role="menu"] *):not([aria-modal="true"] *),
header:not([role="complementary"] *):not([role="dialog"] *):not([aria-modal="true"] *) svg:not(.VfPpkd-LgbsSe *):not([role="menu"] *):not([aria-modal="true"] *) :is(path[fill="#5f6368" i], path[fill="#444746" i], path[fill="#3c4043" i], path[fill="#202124" i], path[fill="#1f1f1f" i], path[fill="#000000" i], path[fill="#000" i]) {
     fill: ${MONACO_HEADER_COLORS.headerIcons} !important;
}

[role="complementary"] header {
     background: transparent !important;
}

#bas-sort-btn {
     filter: hue-rotate(${-MONACO_DEFAULT_SETTINGS.hueRotate}deg) invert(1) !important;
}

div[aria-modal="true"],
.vL6DV,
.vZzXQ,
.awn63d,
.ZBGfLd,
.N3bjuf,
.td5WLe,
.hmN6tf,
.OaLLmb,
div[role=menu],
div[role=complementary],
.wNGeMc {
     background: #F7F7F7 !important;
     filter: invert(1) hue-rotate(${MONACO_DEFAULT_SETTINGS.hueRotate}deg) !important;
     text-shadow: 0 0 0 rgba(0, 0, 0, 1);
}

:is(.UeVsd, .z2IeMc):not(:where(${invertedContainers})) {
     filter: invert(1) hue-rotate(${MONACO_DEFAULT_SETTINGS.hueRotate}deg) !important;
     text-shadow: 0 0 0 rgba(0, 0, 0, 1);
}

.MocG8c, .icpHQc, input[type=text] {
     text-shadow: 0 0 0 rgba(0, 0, 0, 1);
}

.LDouke, .MJnCFe {
     border-left: 1px #25231f solid !important;
}

.g3VIld {
     background: #F7F7F7 !important;
     filter: invert(100%) hue-rotate(${MONACO_DEFAULT_SETTINGS.hueRotate}deg) !important;
     text-shadow: 0 0 0 rgba(0, 0, 0, 1);
}

div.g3VIld .ncFHed {
     position: static !important;
}

div.yggLIc .ncFHed:not([role="listbox"]):not(:has([role="listbox"])), .CtTFvc .eU809d {
     filter: invert(100%) hue-rotate(${MONACO_DEFAULT_SETTINGS.hueRotate}deg) !important;
}

:is(.LjDxcd, .ry3kXd):not(.yggLIc *) {
     filter: invert(1) hue-rotate(${MONACO_DEFAULT_SETTINGS.hueRotate}deg) contrast(1) !important;
     -webkit-font-smoothing: none;
     -moz-osx-font-smoothing: unset;
     font-smoothing: unset;
     font-smooth: never;
}

.ncFHed .MocG8c, .eU809d {
     color: #080808 !important;
}

.MocG8c:not(:where([aria-modal="true"] *, [role="dialog"] *, .g3VIld *, [role="complementary"] *)),
:is(.ry3kXd, .LjDxcd) .MocG8c {
     color: #f7f7f7 !important;
}
`;
}

function updateSuggestions() {
     if (!window.monaco) {
          return;
     }
     if (MONACO_SNIPPETS_PROVIDER) {
          MONACO_SNIPPETS_PROVIDER.dispose?.();
     }

     const allSnippets = MONACO_DEFAULT_SNIPPETS.concat(MONACO_DEFAULT_USER_SNIPPETS);
     const upperSnippetLabels = new Set(allSnippets.map(s => s.label.toUpperCase()));

     function createDependencyProposals(range) {
          return allSnippets.map(el => ({
               kind: window.monaco.languages.CompletionItemKind.Snippet,
               insertTextRules: window.monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
               insertText: el.insertText,
               range,
               label: el.label,
               detail: el.detail,
               documentation: {
                    value: el.documentation ? el.documentation : '```\n' + el.insertText.replace(/(\${\d\:?.*?})/g, '➡️') + '\n```'
               }
          }));
     }

     MONACO_SNIPPETS_PROVIDER = window.monaco.languages.registerCompletionItemProvider('javascript', {
          provideCompletionItems: function (model, position) {
               const word = model.getWordUntilPosition(position);
               const range = {
                    startLineNumber: position.lineNumber,
                    endLineNumber: position.lineNumber,
                    startColumn: word.startColumn,
                    endColumn: word.endColumn
               };

               const textUntilPosition = model.getValueInRange({
                    startLineNumber: 1,
                    startColumn: 1,
                    endLineNumber: position.lineNumber,
                    endColumn: word.startColumn
               });

               const snippets = createDependencyProposals(range);
               const rawWords = [...textUntilPosition.matchAll(/\w+/gi)].map(x => x[0]);
               if (!rawWords.length) {
                    return { suggestions: snippets };
               }

               const words = [...new Set(rawWords.filter(w => !upperSnippetLabels.has(w.toUpperCase())))].map(w => ({
                    kind: window.monaco.languages.CompletionItemKind.Text,
                    label: w,
                    insertText: w,
                    range
               }));

               return {
                    suggestions: snippets.concat(words)
               };
          }
     });
}

function removeSearchElements() {
     document.querySelectorAll('#inject-content-search-buttons').forEach(el => el.remove());
}

function changeSearchButtonsStatus(enabled) {
     const searchElem = document.getElementById('inject-content-search-buttons');
     if (!searchElem) {
          return;
     }
     searchElem.childNodes.forEach(child => {
          child.classList.toggle('disabled', !enabled);
     });
}


function insertButtons() {
     const filesUl = getFilesUl();
     const headerRow = filesUl?.parentNode?.parentNode?.firstChild;
     const anchor = headerRow?.firstChild;
     if (!filesUl || !anchor || !headerRow.querySelector('button, [role="button"]')) {
          return;
     }
     disableNativeAlphaSortIfNeeded(filesUl);
     document.querySelectorAll('#bas-sort-btn').forEach(el => el.remove());
     const sortFilesBtn = createElement(
          {
               "id": "bas-sort-btn",
               "class": "google-material-icons",
               "title": MONACO_MESSAGES.SORT_FILES_BUTTON,
               "aria-label": MONACO_MESSAGES.SORT_FILES_BUTTON,
               "style": `color:${MONACO_HEADER_COLORS.extensionIcons}; cursor:pointer; margin: 0px 5px; user-select:none;`
          },
          [],
          { "onclick": toggleSortDropdown },
          "swap_vert"
     );
     anchor.after(sortFilesBtn);
}

function insertDivToReplacePart() {
     removeSearchElements();
     if (!MONACO_SEARCH_API?.controller) {
          return null;
     }

     const prevBtn = createElement(
          {
               "title": MONACO_MESSAGES.PREVIOUS_FILE,
               "class": "button codicon codicon-arrow-left",
               "role": "button",
               "aria-label": MONACO_MESSAGES.PREVIOUS_FILE,
               "aria-disabled": "false",
               "value": "previous"
          },
          [],
          { "onclick": updateGlobalSearchResult }
     );
     const numResult = createElement({
          "style": "padding-right: 10px;",
          "title": MONACO_MESSAGES.CURRENT_TOTAL_FILES,
          "aria-label": MONACO_MESSAGES.CURRENT_TOTAL_FILES
     });
     const nextBtn = createElement(
          {
               "title": MONACO_MESSAGES.NEXT_FILE,
               "class": "button codicon codicon-arrow-right",
               "role": "button",
               "aria-label": MONACO_MESSAGES.NEXT_FILE,
               "aria-disabled": "false",
               "value": "next"
          },
          [],
          { "onclick": updateGlobalSearchResult }
     );

     const rootDiv = createElement(
          { "class": "replace-actions", "id": "inject-content-search-buttons", "style": "position: absolute; right: 10px;" },
          [numResult, prevBtn, nextBtn]
     );

     const parent = Array.from(MONACO_SEARCH_API.controller._widget._domNode.childNodes).find(node => node.className === 'replace-part');
     if (parent) {
          parent.appendChild(rootDiv);
     }
     return numResult;
}

function showGlobalSearchIcon() {
     const button = document.querySelector('.button.toggle.left.codicon-find-collapsed');
     if (button) {
          button.classList.replace('codicon-find-collapsed', 'codicon-search');
     }
}

function globalSearchHook(e) {
     if (!e.isRevealed && !e.isReplaceRevealed && !e.moveCursor && !e.updateHistory && !e.matchesCount && !e.matchesPosition && !e.searchScope) {
          return;
     }
     if (!MONACO_SEARCH_API.searchParams.searchString) {
          if (MONACO_SEARCH_API.numResultDiv) {
               MONACO_SEARCH_API.numResultDiv.innerText = '';
          }
          changeSearchButtonsStatus(false);
          return;
     }
     MONACO_SEARCH_API.debounceSearch();
}


function updateGlobalSearchResult(e, dir) {
     if (!MONACO_SEARCH_API?.searchParams.searchString) {
          changeSearchButtonsStatus(false);
          return;
     }
     const currentModel = MONACO_SEARCH_API.editor.getModel();
     if (!currentModel) {
          return;
     }

     const allMatches = findAllMatches(MONACO_SEARCH_API.searchParams);
     changeSearchButtonsStatus(Boolean(allMatches.length));

     const currentModelUri = currentModel.uri.toString();
     const currentModelIndx = allMatches.findIndex(match => match.uri === currentModelUri);

     if (allMatches.length > 1 || (allMatches[0] && allMatches[0].uri !== currentModelUri)) {
          showGlobalSearchIcon();
     }

     const resultLabel = MONACO_SEARCH_API.numResultDiv;
     if (!e || !allMatches.length || (allMatches.length === 1 && allMatches[0].uri === currentModelUri)) {
          if (resultLabel) {
               resultLabel.innerText = (currentModelIndx + 1) + "/" + allMatches.length;
          }
          return;
     }

     let nextModelIndx;
     if (dir === 'next' || e.target?.attributes?.value?.value === 'next') {
          nextModelIndx = currentModelIndx < allMatches.length - 1 ? currentModelIndx + 1 : 0;
     } else {
          nextModelIndx = currentModelIndx > 0 ? currentModelIndx - 1 : allMatches.length - 1;
     }

     if (resultLabel) {
          resultLabel.innerText = (nextModelIndx + 1) + "/" + allMatches.length;
     }
     goToSearchResult(allMatches[nextModelIndx]);
}

function createElement(attributes = {}, childs = [], events = {}, innerText = '', tag = 'div') {
     const el = document.createElement(tag);
     el.innerText = innerText;
     for (const key in attributes) {
          el.setAttribute(key, attributes[key]);
     }
     for (const child of childs) {
          el.appendChild(child);
     }
     for (const key in events) {
          el[key] = events[key];
     }
     return el;
}

function findAllMatches(params) {
     const results = [];
     window.monaco.editor.getModels().forEach(model => {
          for (const match of model.findMatches(params.searchString, false, params.isRegex, params.matchCase, params.wholeWord, false, 1)) {
               results.push({ model, range: match.range, uri: model.uri.toString() });
          }
     });
     return results;
}

function goToSearchResult(modelObj) {
     MONACO_SEARCH_API.editor.setModel(modelObj.model);
     MONACO_SEARCH_API.editor.setSelection(modelObj.range);
     MONACO_SEARCH_API.editor.revealRangeInCenter(modelObj.range);
}


// ============================================================================
// PERSISTENT SERVER-SIDE FILE SORTING & POINTER DRAG-AND-DROP
// ============================================================================

function getFilesUl() {
     const allUls = Array.from(
          document.querySelectorAll('div[jsslot] ul[role="listbox"]:not([aria-modal="true"] *):not([role="dialog"] *):not(.g3VIld *):not([role="complementary"] *)')
     );
     if (!allUls.length) {
          return null;
     }

     const visibleUls = allUls.filter(ul => ul.offsetWidth > 0 || ul.offsetHeight > 0);
     const candidates = visibleUls.length ? visibleUls : allUls;

     const byHeader = candidates.find(ul => {
          const headerRow = ul.parentNode?.parentNode?.firstChild;
          if (!headerRow) {
               return false;
          }
          if (headerRow.querySelector('#bas-sort-btn, [aria-pressed]')) {
               return true;
          }
          return Array.from(headerRow.querySelectorAll('i, span')).some(
               el => el.textContent.trim() === 'sort_by_alpha'
          );
     });
     if (byHeader) {
          return byHeader;
     }

     const byFileItems = candidates.find(ul =>
          Array.from(ul.querySelectorAll('li[role="option"]')).some(li => {
               const name = getFileName(li).toLowerCase();
               return name === 'appsscript.json' || name.endsWith('.gs') || name.endsWith('.html');
          })
     );
     if (byFileItems) {
          return byFileItems;
     }

     return candidates.length % 2 === 0
          ? candidates[candidates.length - 1]
          : (candidates[candidates.length - 3] || candidates[0]);
}

function getFileName(li) {
     return li?.querySelector('div[title]')?.getAttribute('title') || li?.getAttribute('aria-label') || '';
}

function isMovableFile(li) {
     const name = getFileName(li);
     return Boolean(name && name !== 'appsscript.json');
}

function getMovableFileItems(filesUl = getFilesUl()) {
     if (!filesUl) {
          return [];
     }
     return Array.from(filesUl.querySelectorAll('li[role="option"]')).filter(isMovableFile);
}

function getMovableFileNames(filesUl = getFilesUl()) {
     return getMovableFileItems(filesUl).map(getFileName);
}

function findScrollableAncestor(el) {
     let node = el?.parentElement;
     while (node && node !== document.body && node !== document.documentElement) {
          const st = window.getComputedStyle(node);
          if (/(auto|scroll|overlay)/.test(st.overflowY) && node.scrollHeight > node.clientHeight) {
               return node;
          }
          node = node.parentElement;
     }
     return el?.parentElement || null;
}

function findFileMenuButton(li) {
     if (!li) {
          return null;
     }
     const titleEl = li.querySelector('div[title]');
     const isNotRowItself = el => el && el !== li && (!titleEl || !el.contains(titleEl));

     const popupBtns = Array.from(li.querySelectorAll('[aria-haspopup="menu"], [aria-haspopup="true"]')).filter(isNotRowItself);
     if (popupBtns.length) {
          return popupBtns[popupBtns.length - 1];
     }

     const icon = Array.from(li.querySelectorAll('i, span')).find(
          el => el.textContent.trim() === 'more_vert' && isNotRowItself(el)
     );
     if (icon) {
          const wrapper = icon.closest('button, [role="button"], [jsaction]');
          return isNotRowItself(wrapper) ? wrapper : icon;
     }

     const btns = Array.from(li.querySelectorAll('button, [role="button"]')).filter(isNotRowItself);
     return btns.length ? btns[btns.length - 1] : null;
}

function sleep(ms) {
     return new Promise(resolve => setTimeout(resolve, ms));
}

function dispatchHoverChain(targetEl, stopAtAncestor) {
     if (!targetEl) {
          return;
     }
     const rect = targetEl.getBoundingClientRect();
     const clientX = rect.left + rect.width / 2;
     const clientY = rect.top + rect.height / 2;
     const bubbleOpts = {
          bubbles: true,
          cancelable: true,
          view: window,
          clientX,
          clientY,
          relatedTarget: document.body
     };
     targetEl.dispatchEvent(new PointerEvent('pointerover', bubbleOpts));
     targetEl.dispatchEvent(new MouseEvent('mouseover', bubbleOpts));

     let node = targetEl;
     const chain = [];
     while (node) {
          chain.unshift(node);
          if (node === stopAtAncestor || node === document.body) {
               break;
          }
          node = node.parentElement;
     }
     const enterOpts = {
          bubbles: false,
          cancelable: false,
          view: window,
          clientX,
          clientY,
          relatedTarget: document.body
     };
     chain.forEach(el => {
          el.dispatchEvent(new PointerEvent('pointerenter', enterOpts));
          el.dispatchEvent(new MouseEvent('mouseenter', enterOpts));
     });
}

async function dispatchPressAndRelease(el) {
     const rect = el.getBoundingClientRect();
     const clientX = rect.left + rect.width / 2;
     const clientY = rect.top + rect.height / 2;
     const baseOpts = { bubbles: true, cancelable: true, view: window, clientX, clientY, button: 0 };

     el.dispatchEvent(new PointerEvent('pointerdown', Object.assign({ buttons: 1 }, baseOpts)));
     el.dispatchEvent(new MouseEvent('mousedown', Object.assign({ buttons: 1 }, baseOpts)));
     await sleep(25);
     el.dispatchEvent(new PointerEvent('pointerup', Object.assign({ buttons: 0 }, baseOpts)));
     el.dispatchEvent(new MouseEvent('mouseup', Object.assign({ buttons: 0 }, baseOpts)));
     el.dispatchEvent(new MouseEvent('click', Object.assign({ buttons: 0 }, baseOpts)));
}

function getVisibleMenus() {
     return Array.from(document.querySelectorAll('[role="menu"]')).filter(menu => {
          const style = window.getComputedStyle(menu);
          return style.display !== 'none' && style.visibility !== 'hidden' && menu.offsetWidth > 0 && menu.offsetHeight > 0;
     });
}

function isFileContextMenu(menu, isNewlyOpened = false) {
     const items = Array.from(menu.querySelectorAll('[role="menuitem"]')).filter(el => {
          const st = window.getComputedStyle(el);
          return st.display !== 'none' && st.visibility !== 'hidden' && el.getAttribute('aria-hidden') !== 'true';
     });
     if (items.length < 3 || items.length > 7) {
          return false;
     }
     const combinedText = items.map(el => el.textContent).join(' ');
     if (/(?<![\p{L}\p{N}_])(cambiar nombre|rename|copia|copy|borrar|delete|arriba|abajo|up|down|cima|baixo|haut|bas|oben|unten|su|giù|amunt|avall)(?![\p{L}\p{N}_])/iu.test(combinedText)) {
          return true;
     }
     return isNewlyOpened && menu.getBoundingClientRect().left < 500;
}

function findNewlyOpenedFileMenu(menusBefore) {
     const visible = getVisibleMenus();
     const newlyOpened = visible.find(m => !menusBefore.has(m) && isFileContextMenu(m, true));
     if (newlyOpened) {
          return newlyOpened;
     }
     return visible.find(m => isFileContextMenu(m, false)) || null;
}

async function closeSpecificMenu(menu, timeoutMs = 250) {
     if (!menu || !getVisibleMenus().includes(menu)) {
          return;
     }
     const escOpts = { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true, cancelable: true };
     menu.dispatchEvent(new KeyboardEvent('keydown', escOpts));
     menu.dispatchEvent(new KeyboardEvent('keyup', escOpts));
     (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', escOpts));

     let deadline = Date.now() + 80;
     while (Date.now() < deadline && getVisibleMenus().includes(menu)) {
          await sleep(20);
     }

     if (getVisibleMenus().includes(menu)) {
          const outOpts = { bubbles: true, cancelable: true, view: window, clientX: 2, clientY: 2, button: 0 };
          document.body.dispatchEvent(new PointerEvent('pointerdown', Object.assign({ buttons: 1 }, outOpts)));
          document.body.dispatchEvent(new MouseEvent('mousedown', Object.assign({ buttons: 1 }, outOpts)));
          document.body.dispatchEvent(new PointerEvent('pointerup', Object.assign({ buttons: 0 }, outOpts)));
          document.body.dispatchEvent(new MouseEvent('mouseup', Object.assign({ buttons: 0 }, outOpts)));
          document.body.dispatchEvent(new MouseEvent('click', Object.assign({ buttons: 0 }, outOpts)));

          deadline = Date.now() + timeoutMs;
          while (Date.now() < deadline && getVisibleMenus().includes(menu)) {
               await sleep(20);
          }
     }
}

function findMoveMenuItem(menu, direction, currentIndex, totalMovable) {
     const items = Array.from(menu.querySelectorAll('[role="menuitem"]')).filter(el => {
          const st = window.getComputedStyle(el);
          return st.display !== 'none' && st.visibility !== 'hidden' && el.getAttribute('aria-hidden') !== 'true';
     });
     if (items.length <= 3) {
          return null;
     }

     const pattern = direction === 'up'
          ? /(?<![\p{L}\p{N}_])(arriba|up|cima|acima|haut|oben|su|amunt)(?![\p{L}\p{N}_])/iu
          : /(?<![\p{L}\p{N}_])(abajo|down|baixo|bas|unten|giù|avall)(?![\p{L}\p{N}_])/iu;

     let target = items.find(el => pattern.test(el.textContent));

     if (!target) {
          if (items.length >= 5) {
               target = direction === 'up' ? items[items.length - 2] : items[items.length - 1];
          } else if (items.length === 4) {
               if (currentIndex === 0 && direction === 'down') {
                    target = items[3];
               } else if (currentIndex === totalMovable - 1 && direction === 'up') {
                    target = items[3];
               }
          }
     }

     if (!target || target.getAttribute('aria-disabled') === 'true' || target.classList.contains('RDPZE')) {
          return null;
     }
     return target;
}

async function activateWizMenuItem(moveItem, openMenu) {
     const innerTarget = moveItem.querySelector('.jO7h3c') || moveItem;
     dispatchHoverChain(innerTarget, openMenu);
     await sleep(30);
     await dispatchPressAndRelease(innerTarget);
}

function dispatchEnterOnMenuItem(moveItem, openMenu) {
     const innerTarget = moveItem.querySelector('.jO7h3c') || moveItem;
     dispatchHoverChain(innerTarget, openMenu);
     moveItem.focus?.();
     const enterOpts = { key: 'Enter', code: 'Enter', keyCode: 13, which: 13, bubbles: true, cancelable: true };
     moveItem.dispatchEvent(new KeyboardEvent('keydown', enterOpts));
     moveItem.dispatchEvent(new KeyboardEvent('keypress', enterOpts));
     moveItem.dispatchEvent(new KeyboardEvent('keyup', enterOpts));
}

async function moveFileOneStep(fileName, direction) {
     if (BAS_SORT_STATE.cancelled) {
          return { ok: false, reason: 'cancelled' };
     }

     const filesUl = getFilesUl();
     const movableItems = getMovableFileItems(filesUl);
     const currentIndex = movableItems.findIndex(li => getFileName(li) === fileName);
     const expectedIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

     if (currentIndex === -1 || expectedIndex < 0 || expectedIndex >= movableItems.length) {
          return { ok: false, reason: 'bounds' };
     }

     const preOpenFileMenu = getVisibleMenus().find(m => isFileContextMenu(m, false));
     if (preOpenFileMenu) {
          await closeSpecificMenu(preOpenFileMenu);
     }

     const targetLi = movableItems[currentIndex];
     targetLi.scrollIntoView({ block: 'nearest' });

     const titleEl = targetLi.querySelector('div[title]') || targetLi;
     dispatchHoverChain(titleEl, targetLi);
     await sleep(30);

     const menuBtn = findFileMenuButton(targetLi);
     if (!menuBtn) {
          return { ok: false, reason: 'no-button' };
     }

     const forcedStyles = [];
     let cursor = menuBtn;
     while (cursor && cursor !== targetLi) {
          const st = window.getComputedStyle(cursor);
          if (st.display === 'none') {
               forcedStyles.push([cursor, 'display', cursor.style.getPropertyValue('display'), cursor.style.getPropertyPriority('display')]);
               cursor.style.setProperty('display', 'inline-flex', 'important');
          }
          if (st.visibility === 'hidden') {
               forcedStyles.push([cursor, 'visibility', cursor.style.getPropertyValue('visibility'), cursor.style.getPropertyPriority('visibility')]);
               cursor.style.setProperty('visibility', 'visible', 'important');
          }
          if (st.opacity === '0') {
               forcedStyles.push([cursor, 'opacity', cursor.style.getPropertyValue('opacity'), cursor.style.getPropertyPriority('opacity')]);
               cursor.style.setProperty('opacity', '1', 'important');
          }
          cursor = cursor.parentElement;
     }

     let openMenu = null;
     try {
          const menusBefore = new Set(getVisibleMenus());

          menuBtn.click();
          let deadline = Date.now() + 180;
          while (Date.now() < deadline && !openMenu) {
               if (BAS_SORT_STATE.cancelled) {
                    return { ok: false, reason: 'cancelled' };
               }
               await sleep(20);
               openMenu = findNewlyOpenedFileMenu(menusBefore);
          }

          if (!openMenu) {
               dispatchHoverChain(menuBtn, targetLi);
               await dispatchPressAndRelease(menuBtn);
               deadline = Date.now() + 350;
               while (Date.now() < deadline && !openMenu) {
                    if (BAS_SORT_STATE.cancelled) {
                         return { ok: false, reason: 'cancelled' };
                    }
                    await sleep(20);
                    openMenu = findNewlyOpenedFileMenu(menusBefore);
               }
          }

          if (!openMenu) {
               return { ok: false, reason: 'menu-timeout' };
          }

          // Wait for Quantum Wiz / Closure menu opening guard (~150 ms)
          await sleep(165);
          if (BAS_SORT_STATE.cancelled) {
               await closeSpecificMenu(openMenu, 100);
               return { ok: false, reason: 'cancelled' };
          }

          const moveItem = findMoveMenuItem(openMenu, direction, currentIndex, movableItems.length);
          if (!moveItem) {
               await closeSpecificMenu(openMenu);
               return { ok: false, reason: 'move-unavailable' };
          }

          await activateWizMenuItem(moveItem, openMenu);

          let retryStage = 0;
          const startedWait = Date.now();
          const moveDeadline = startedWait + 3000;

          while (Date.now() < moveDeadline) {
               if (BAS_SORT_STATE.cancelled) {
                    await closeSpecificMenu(openMenu, 100);
                    return { ok: false, reason: 'cancelled' };
               }
               await sleep(25);
               const names = getMovableFileNames();
               if (names[expectedIndex] === fileName) {
                    await closeSpecificMenu(openMenu, 150);
                    await sleep(25);
                    return { ok: true };
               }

               const elapsed = Date.now() - startedWait;
               if (retryStage === 0 && elapsed > 380 && getVisibleMenus().includes(openMenu)) {
                    retryStage = 1;
                    await activateWizMenuItem(moveItem, openMenu);
               } else if (retryStage === 1 && elapsed > 820 && getVisibleMenus().includes(openMenu)) {
                    retryStage = 2;
                    dispatchEnterOnMenuItem(moveItem, openMenu);
               }
          }

          await closeSpecificMenu(openMenu);
          return { ok: false, reason: 'reorder-timeout' };
     } finally {
          forcedStyles.forEach(([el, prop, prevVal, prevPrio]) => {
               if (prevVal) {
                    el.style.setProperty(prop, prevVal, prevPrio);
               } else {
                    el.style.removeProperty(prop);
               }
          });
     }
}

function findNativeAlphaSortButton(filesUl = getFilesUl()) {
     const headerRow = filesUl?.parentNode?.parentNode?.firstChild;
     if (!headerRow) {
          return null;
     }

     const icon = Array.from(headerRow.querySelectorAll('i, span')).find(
          el => el.textContent.trim() === 'sort_by_alpha'
     );
     if (icon) {
          const btn = icon.closest('button, [role="button"]');
          if (btn && headerRow.contains(btn) && btn.id !== 'bas-sort-btn') {
               return btn;
          }
     }

     const toggleBtn = headerRow.querySelector('button[aria-pressed]:not(#bas-sort-btn), [role="button"][aria-pressed]:not(#bas-sort-btn)');
     if (toggleBtn) {
          return toggleBtn;
     }

     return headerRow.querySelector(
          '[aria-label*="alphabet" i]:not(#bas-sort-btn), [aria-label*="alfab" i]:not(#bas-sort-btn), [data-tooltip*="alphabet" i]:not(#bas-sort-btn), [data-tooltip*="alfab" i]:not(#bas-sort-btn)'
     );
}

async function disableNativeAlphaSortIfNeeded(filesUl = getFilesUl()) {
     const nativeBtn = findNativeAlphaSortButton(filesUl);
     if (!nativeBtn) {
          return;
     }
     if (nativeBtn.getAttribute('aria-pressed') === 'true') {
          nativeBtn.click();
          await sleep(180);
     }
     nativeBtn.style.setProperty('display', 'none', 'important');
}

let basStatusTimer = null;
function showSortStatus(text, autoHideMs = 0) {
     let el = document.getElementById('bas-sort-status');
     if (!el) {
          el = createElement({ id: 'bas-sort-status' });
          document.body.appendChild(el);
     }
     clearTimeout(basStatusTimer);
     if (!text) {
          el.style.display = 'none';
          return;
     }
     el.textContent = text;
     el.style.display = 'block';
     if (autoHideMs > 0) {
          basStatusTimer = setTimeout(() => {
               el.style.display = 'none';
          }, autoHideMs);
     }
}

function splitFileParts(fileName) {
     const dotIdx = fileName.lastIndexOf('.');
     return dotIdx > 0
          ? [fileName.slice(0, dotIdx), fileName.slice(dotIdx + 1)]
          : [fileName, ''];
}

function compareFileNames(a, b) {
     const [baseA, extA] = splitFileParts(a);
     const [baseB, extB] = splitFileParts(b);
     return (
          baseA.localeCompare(baseB, undefined, { numeric: true, sensitivity: 'base' }) ||
          extA.localeCompare(extB, undefined, { numeric: true, sensitivity: 'base' }) ||
          a.localeCompare(b)
     );
}

function buildSortedTargetOrder(names, mode) {
     const uniquePinned = [...new Set(MONACO_PINNED_FILES)];
     const pinnedSet = new Set(uniquePinned);
     const pinnedPresent = uniquePinned.filter(name => names.includes(name));
     const rest = names.filter(name => !pinnedSet.has(name));

     const getTypeRank = name => {
          const lower = name.toLowerCase();
          if (lower.endsWith('.gs')) return 0;
          if (lower.endsWith('.html')) return 1;
          return 2;
     };

     rest.sort((a, b) => {
          if (mode === 'desc') {
               return compareFileNames(b, a);
          }
          if (mode === 'type') {
               const rankDiff = getTypeRank(a) - getTypeRank(b);
               if (rankDiff !== 0) {
                    return rankDiff;
               }
          }
          return compareFileNames(a, b);
     });

     return pinnedPresent.concat(rest);
}

function countSwapInversions(current, target) {
     const rank = new Map(target.map((name, idx) => [name, idx]));
     let count = 0;
     for (let i = 0; i < current.length; i++) {
          for (let j = i + 1; j < current.length; j++) {
               if (rank.get(current[i]) > rank.get(current[j])) {
                    count++;
               }
          }
     }
     return count;
}

function formatSortError(abortReason) {
     if (abortReason === 'move-unavailable') {
          return MONACO_MESSAGES.ERR_SORT_UNAVAILABLE;
     }
     if (abortReason === 'no-button') {
          return MONACO_MESSAGES.ERR_NO_MENU_BUTTON;
     }
     if (abortReason === 'menu-timeout') {
          return MONACO_MESSAGES.ERR_MENU_TIMEOUT;
     }
     return formatMessage(MONACO_MESSAGES.ERR_MOVE_FAILED, { reason: abortReason });
}

async function runPersistentSort(mode) {
     closeSortDropdown();
     if (BAS_SORT_STATE.running) {
          BAS_SORT_STATE.cancelled = true;
          return;
     }

     const filesUl = getFilesUl();
     if (!filesUl) {
          return;
     }

     await disableNativeAlphaSortIfNeeded(filesUl);

     const initialNames = getMovableFileNames(filesUl);
     if (initialNames.length < 2) {
          showSortStatus(MONACO_MESSAGES.NOT_ENOUGH_FILES, 2000);
          return;
     }

     const targetOrder = buildSortedTargetOrder(initialNames, mode);
     const totalSteps = countSwapInversions(initialNames, targetOrder);
     if (totalSteps === 0) {
          showSortStatus(MONACO_MESSAGES.ALREADY_SORTED, 2000);
          return;
     }

     BAS_SORT_STATE.running = true;
     BAS_SORT_STATE.cancelled = false;
     document.body.classList.add('bas-sorting-active');

     let step = 0;
     let abortReason = null;

     try {
          for (let i = 0; i < targetOrder.length; i++) {
               const desiredFile = targetOrder[i];
               while (!BAS_SORT_STATE.cancelled) {
                    const currentNames = getMovableFileNames();
                    const pos = currentNames.indexOf(desiredFile);
                    if (pos === -1) {
                         abortReason = 'file-missing';
                         break;
                    }
                    if (pos <= i) {
                         break;
                    }
                    step++;
                    showSortStatus(formatMessage(MONACO_MESSAGES.SORTING_PROGRESS, {
                         step: Math.min(step, totalSteps),
                         total: totalSteps
                    }));
                    const res = await moveFileOneStep(desiredFile, 'up');
                    if (!res.ok) {
                         if (res.reason !== 'cancelled') {
                              abortReason = res.reason;
                         }
                         break;
                    }
               }
               if (BAS_SORT_STATE.cancelled || abortReason) {
                    break;
               }
          }
     } finally {
          document.body.classList.remove('bas-sorting-active');
          BAS_SORT_STATE.running = false;
     }

     if (abortReason) {
          showSortStatus(formatSortError(abortReason), 3800);
     } else if (BAS_SORT_STATE.cancelled) {
          showSortStatus(MONACO_MESSAGES.SORT_CANCELLED, 2200);
     } else {
          showSortStatus(MONACO_MESSAGES.SORT_SAVED, 2200);
     }
}

async function moveSingleFileToIndex(fileName, targetIndex) {
     if (BAS_SORT_STATE.running) {
          return;
     }

     const filesUl = getFilesUl();
     if (!filesUl) {
          return;
     }

     await disableNativeAlphaSortIfNeeded(filesUl);

     const initialNames = getMovableFileNames(filesUl);
     const startIndex = initialNames.indexOf(fileName);
     if (startIndex === -1 || startIndex === targetIndex) {
          return;
     }

     const clampedTarget = Math.max(0, Math.min(targetIndex, initialNames.length - 1));
     const totalSteps = Math.abs(clampedTarget - startIndex);
     const maxSteps = totalSteps + 2;

     BAS_SORT_STATE.running = true;
     BAS_SORT_STATE.cancelled = false;
     document.body.classList.add('bas-sorting-active');

     let step = 0;
     let abortReason = null;

     try {
          while (!BAS_SORT_STATE.cancelled && step < maxSteps) {
               const currentNames = getMovableFileNames();
               const currentPos = currentNames.indexOf(fileName);
               if (currentPos === -1) {
                    abortReason = 'file-missing';
                    break;
               }
               if (currentPos === clampedTarget) {
                    break;
               }
               const direction = clampedTarget < currentPos ? 'up' : 'down';
               step++;
               showSortStatus(formatMessage(MONACO_MESSAGES.MOVING_PROGRESS, {
                    file: fileName,
                    step: Math.min(step, totalSteps),
                    total: totalSteps
               }));
               const res = await moveFileOneStep(fileName, direction);
               if (!res.ok) {
                    if (res.reason !== 'cancelled') {
                         abortReason = res.reason;
                    }
                    break;
               }
          }
     } finally {
          document.body.classList.remove('bas-sorting-active');
          BAS_SORT_STATE.running = false;
     }

     if (abortReason) {
          showSortStatus(formatSortError(abortReason), 3800);
     } else if (BAS_SORT_STATE.cancelled) {
          showSortStatus(MONACO_MESSAGES.MOVE_CANCELLED, 2000);
     } else {
          showSortStatus(MONACO_MESSAGES.MOVE_SAVED, 1800);
     }
}

function closeSortDropdown() {
     document.getElementById('bas-sort-dropdown')?.remove();
}

function toggleSortDropdown(e) {
     e.stopPropagation();
     if (BAS_SORT_STATE.running) {
          BAS_SORT_STATE.cancelled = true;
          return;
     }

     const existing = document.getElementById('bas-sort-dropdown');
     if (existing) {
          existing.remove();
          return;
     }

     const btnRect = e.currentTarget.getBoundingClientRect();
     const options = [
          { label: MONACO_MESSAGES.SORT_ASC_LABEL, hint: MONACO_MESSAGES.SORT_ASC_HINT, mode: 'asc' },
          { label: MONACO_MESSAGES.SORT_DESC_LABEL, hint: MONACO_MESSAGES.SORT_DESC_HINT, mode: 'desc' },
          { label: MONACO_MESSAGES.SORT_BY_TYPE_LABEL, hint: MONACO_MESSAGES.SORT_BY_TYPE_HINT, mode: 'type' }
     ];

     const itemNodes = options.map(opt => {
          const labelSpan = createElement({}, [], {}, opt.label, 'span');
          const hintSpan = createElement({ 'class': 'bas-sort-hint' }, [], {}, opt.hint, 'span');
          return createElement(
               { 'class': 'bas-sort-item' },
               [labelSpan, hintSpan],
               { onclick: () => runPersistentSort(opt.mode) }
          );
     });

     const dropdown = createElement({ id: 'bas-sort-dropdown' }, itemNodes);
     document.body.appendChild(dropdown);

     const ddRect = dropdown.getBoundingClientRect();
     const left = Math.min(
          Math.max(8, Math.round(btnRect.left)),
          Math.max(8, window.innerWidth - Math.round(ddRect.width) - 8)
     );
     const top = btnRect.bottom + 4 + ddRect.height > window.innerHeight
          ? Math.max(8, Math.round(btnRect.top - ddRect.height - 4))
          : Math.round(btnRect.bottom + 4);

     dropdown.style.left = `${left}px`;
     dropdown.style.top = `${top}px`;
}

function getDropIndicator() {
     let indicator = document.getElementById('bas-drop-indicator');
     if (!indicator) {
          indicator = createElement({ id: 'bas-drop-indicator' });
          document.body.appendChild(indicator);
     }
     return indicator;
}

function hideDropIndicator() {
     const indicator = document.getElementById('bas-drop-indicator');
     if (indicator) {
          indicator.style.display = 'none';
     }
}

function getDragGhost() {
     let ghost = document.getElementById('bas-drag-ghost');
     if (!ghost) {
          ghost = createElement({ id: 'bas-drag-ghost' });
          document.body.appendChild(ghost);
     }
     return ghost;
}

function stopDragAutoScroll() {
     if (BAS_DRAG_STATE.rafId !== null) {
          cancelAnimationFrame(BAS_DRAG_STATE.rafId);
          BAS_DRAG_STATE.rafId = null;
     }
}

function cleanupDragVisuals() {
     stopDragAutoScroll();
     hideDropIndicator();
     const ghost = document.getElementById('bas-drag-ghost');
     if (ghost) {
          ghost.style.display = 'none';
     }
     document.body.classList.remove('bas-dragging-cursor');
     document.querySelectorAll('li[role="option"].bas-dragging').forEach(el => el.classList.remove('bas-dragging'));
     BAS_DRAG_STATE.session = null;
}

function updateDragDropTarget(session) {
     const filesUl = getFilesUl();
     const movableItems = getMovableFileItems(filesUl);
     const fromIndex = movableItems.findIndex(item => getFileName(item) === session.fileName);
     if (!filesUl || movableItems.length < 2 || fromIndex === -1) {
          hideDropIndicator();
          session.targetIndex = null;
          return;
     }

     const ulRect = filesUl.getBoundingClientRect();
     if (session.lastX < ulRect.left - 60 || session.lastX > ulRect.right + 120) {
          hideDropIndicator();
          session.targetIndex = null;
          return;
     }

     const rects = movableItems.map(item => item.getBoundingClientRect());
     const firstRect = rects[0];
     const lastRect = rects[rects.length - 1];

     let slotIndex = rects.length;
     let lineY = lastRect.bottom;

     if (session.lastY <= firstRect.top + firstRect.height / 2) {
          slotIndex = 0;
          lineY = firstRect.top;
     } else if (session.lastY >= lastRect.top + lastRect.height / 2) {
          slotIndex = rects.length;
          lineY = lastRect.bottom;
     } else {
          for (let i = 0; i < rects.length; i++) {
               if (session.lastY < rects[i].top + rects[i].height / 2) {
                    slotIndex = i;
                    lineY = rects[i].top;
                    break;
               }
          }
     }

     const toIndex = slotIndex > fromIndex ? slotIndex - 1 : slotIndex;
     if (toIndex === fromIndex) {
          hideDropIndicator();
          session.targetIndex = null;
          return;
     }

     session.targetIndex = toIndex;
     const indicator = getDropIndicator();
     indicator.style.left = `${Math.round(firstRect.left)}px`;
     indicator.style.width = `${Math.round(firstRect.width)}px`;
     indicator.style.top = `${Math.round(lineY - 1)}px`;
     indicator.style.display = 'block';
}

function syncDragAutoScroll(session) {
     const sp = session.scrollParent;
     if (!sp || sp.scrollHeight <= sp.clientHeight) {
          session.scrollDelta = 0;
          stopDragAutoScroll();
          return;
     }

     const spRect = sp.getBoundingClientRect();
     const edgeZone = 28;
     if (session.lastY < spRect.top + edgeZone) {
          session.scrollDelta = -6;
     } else if (session.lastY > spRect.bottom - edgeZone) {
          session.scrollDelta = 6;
     } else {
          session.scrollDelta = 0;
          stopDragAutoScroll();
          return;
     }

     if (BAS_DRAG_STATE.rafId === null) {
          const tick = () => {
               const s = BAS_DRAG_STATE.session;
               if (!s?.active || !s.scrollDelta || !s.scrollParent) {
                    BAS_DRAG_STATE.rafId = null;
                    return;
               }
               const prevTop = s.scrollParent.scrollTop;
               s.scrollParent.scrollTop += s.scrollDelta;
               if (s.scrollParent.scrollTop !== prevTop) {
                    updateDragDropTarget(s);
               }
               BAS_DRAG_STATE.rafId = requestAnimationFrame(tick);
          };
          BAS_DRAG_STATE.rafId = requestAnimationFrame(tick);
     }
}

document.addEventListener('click', e => {
     if (!e.target.closest?.('#bas-sort-dropdown, #bas-sort-btn')) {
          closeSortDropdown();
     }
});

document.addEventListener('keydown', e => {
     if (!e.isTrusted) {
          return;
     }
     if (e.key === 'Escape') {
          closeSortDropdown();
          if (BAS_DRAG_STATE.session?.active) {
               cleanupDragVisuals();
               return;
          }
          if (BAS_SORT_STATE.running) {
               BAS_SORT_STATE.cancelled = true;
          }
     }
});

window.addEventListener('blur', cleanupDragVisuals);

window.addEventListener('pointerdown', e => {
     if (!e.isTrusted || e.button !== 0 || BAS_SORT_STATE.running) {
          return;
     }
     const li = e.target.closest?.('li[role="option"]');
     const filesUl = getFilesUl();
     if (!li || !filesUl || !filesUl.contains(li)) {
          return;
     }
     if (e.target.closest?.('input, textarea, [contenteditable="true"]')) {
          return;
     }
     if (!document.getElementById('bas-sort-btn')) {
          return;
     }
     const menuBtn = findFileMenuButton(li);
     if (menuBtn && menuBtn.contains(e.target)) {
          return;
     }
     if (!isMovableFile(li)) {
          return;
     }

     BAS_DRAG_STATE.session = {
          pointerId: e.pointerId,
          fileName: getFileName(li),
          sourceLi: li,
          scrollParent: findScrollableAncestor(filesUl),
          startX: e.clientX,
          startY: e.clientY,
          lastX: e.clientX,
          lastY: e.clientY,
          scrollDelta: 0,
          active: false,
          targetIndex: null
     };
}, true);

window.addEventListener('pointermove', e => {
     const s = BAS_DRAG_STATE.session;
     if (!s || e.pointerId !== s.pointerId) {
          return;
     }
     if ((e.buttons & 1) === 0) {
          cleanupDragVisuals();
          return;
     }

     s.lastX = e.clientX;
     s.lastY = e.clientY;

     if (!s.active) {
          if (Math.abs(e.clientY - s.startY) < 5) {
               return;
          }
          s.active = true;
          s.sourceLi.classList.add('bas-dragging');
          document.body.classList.add('bas-dragging-cursor');
          closeSortDropdown();
     }

     e.preventDefault();
     e.stopPropagation();

     const ghost = getDragGhost();
     ghost.textContent = formatMessage(MONACO_MESSAGES.DRAG_GHOST_LABEL, { file: s.fileName });
     ghost.style.left = `${Math.round(e.clientX + 14)}px`;
     ghost.style.top = `${Math.round(e.clientY + 10)}px`;
     ghost.style.display = 'block';

     updateDragDropTarget(s);
     syncDragAutoScroll(s);
}, true);

window.addEventListener('pointerup', e => {
     const s = BAS_DRAG_STATE.session;
     if (!s || e.pointerId !== s.pointerId) {
          return;
     }

     if (!s.active) {
          BAS_DRAG_STATE.session = null;
          return;
     }

     e.preventDefault();
     e.stopPropagation();

     const draggedFile = s.fileName;
     const targetIndex = s.targetIndex;
     cleanupDragVisuals();
     BAS_DRAG_STATE.suppressClickUntil = Date.now() + 250;

     if (typeof targetIndex === 'number') {
          moveSingleFileToIndex(draggedFile, targetIndex);
     }
}, true);

window.addEventListener('pointercancel', cleanupDragVisuals, true);

window.addEventListener('click', e => {
     if (Date.now() < BAS_DRAG_STATE.suppressClickUntil) {
          e.preventDefault();
          e.stopPropagation();
          BAS_DRAG_STATE.suppressClickUntil = 0;
     }
}, true);
