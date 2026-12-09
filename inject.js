const styleSheet = document.createElement("style");
styleSheet.id = "bas-monaco-css";
document.head.appendChild(styleSheet);

const embedJs = document.createElement("script");
embedJs.src = chrome.runtime.getURL("embed.js");
document.head.appendChild(embedJs);

const sortStyleSheet = document.createElement("style");
sortStyleSheet.id = "bas-monaco-sort-css";
sortStyleSheet.textContent = `
body.bas-sorting-active [role="menu"],
body.bas-sorting-active .VfPpkd-xl07Ob-XxIAqe {
  opacity: 0 !important;
  pointer-events: none !important;
}

body.bas-dragging-cursor,
body.bas-dragging-cursor * {
  cursor: grabbing !important;
  user-select: none !important;
}

li[role="option"].bas-dragging {
  opacity: 0.4 !important;
}

#bas-drag-ghost {
  position: fixed;
  background: #202124;
  color: #e8eaed;
  border: 1px solid #4fc3f7;
  border-radius: 4px;
  padding: 4px 8px;
  font-family: Roboto, Arial, sans-serif;
  font-size: 12px;
  pointer-events: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.7);
  z-index: 10001;
  display: none;
}

#bas-drop-indicator {
  position: fixed;
  height: 2px;
  background: #4fc3f7;
  box-shadow: 0 0 4px rgba(79, 195, 247, 0.85);
  pointer-events: none;
  z-index: 9999;
  display: none;
}

#bas-sort-dropdown {
  position: fixed;
  background: #181818;
  border: 1px solid #333;
  border-radius: 6px;
  padding: 4px 0;
  min-width: 205px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.75);
  z-index: 9999;
  font-family: Roboto, Arial, sans-serif;
  font-size: 13px;
  color: #e0e0e0;
  user-select: none;
}

#bas-sort-dropdown .bas-sort-item {
  padding: 7px 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

#bas-sort-dropdown .bas-sort-item:hover {
  background: #2a2d2e;
  color: #ffffff;
}

#bas-sort-dropdown .bas-sort-hint {
  font-size: 11px;
  color: #8a8a8a;
}

#bas-sort-status {
  position: fixed;
  bottom: 16px;
  left: 16px;
  background: #181818;
  color: #e0e0e0;
  border: 1px solid #3a3d41;
  border-radius: 6px;
  padding: 8px 12px;
  font-family: Roboto, Arial, sans-serif;
  font-size: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.65);
  z-index: 10000;
  pointer-events: none;
  display: none;
}

div:has(> * > ul[role="listbox"]) > :first-child [aria-pressed]:not(#bas-sort-btn),
[role="button"][aria-label*="Sort files alphabetically" i]:not(#bas-sort-btn),
button[aria-label*="Sort files alphabetically" i]:not(#bas-sort-btn),
[role="button"][aria-label*="alfabéticamente" i]:not(#bas-sort-btn),
button[aria-label*="alfabéticamente" i]:not(#bas-sort-btn) {
  display: none !important;
}
`;
document.head.appendChild(sortStyleSheet);
