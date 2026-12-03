// ==UserScript==
// @name        Ossuary — GitHub Theme
// @namespace   ossuary-theme
// @version     1.2.0
// @description Bone, old blood, and brass color theme for GitHub
// @author      endsouls
// @match       https://github.com/*
// @match       https://gist.github.com/*
// @grant       GM_addStyle
// @run-at      document-start
// ==/UserScript==

(function () {
  "use strict";

  const css = `
/* ============================================================
   OSSUARY — GitHub Theme
   Palette: bone, old blood, brass, ash
   ============================================================ */

:root,
[data-color-mode="dark"][data-dark-theme="dark"],
[data-color-mode="dark"][data-dark-theme="dark_dimmed"],
[data-color-mode="dark"][data-dark-theme="dark_high_contrast"],
[data-color-mode="dark"][data-dark-theme="dark_colorblind"],
[data-color-mode="dark"][data-dark-theme="dark_tritanopia"],
[data-color-mode="auto"][data-dark-theme="dark"],
[data-color-mode="auto"][data-dark-theme="dark_dimmed"],
[data-color-mode="light"][data-light-theme="light"],
[data-color-mode="light"][data-light-theme="light_high_contrast"],
[data-color-mode="light"][data-light-theme="light_colorblind"],
[data-color-mode="light"][data-light-theme="light_tritanopia"],
[data-color-mode="auto"][data-light-theme="light"] {

  /* ---- Base canvas ---- */
  --bgColor-default:          #1a1613 !important;
  --bgColor-muted:            #211e1a !important;
  --bgColor-inset:            #15120f !important;
  --bgColor-emphasis:         #3d3630 !important;

  --color-canvas-default:     #1a1613 !important;
  --color-canvas-overlay:     #211e1a !important;
  --color-canvas-inset:       #15120f !important;
  --color-canvas-subtle:      #211e1a !important;

  /* ---- Foreground / text ---- */
  --fgColor-default:          #d4c8b0 !important;  /* bone */
  --fgColor-muted:            #9e8e76 !important;  /* weathered bone */
  --fgColor-onEmphasis:       #1a1613 !important;

  --color-fg-default:         #d4c8b0 !important;
  --color-fg-muted:           #9e8e76 !important;
  --color-fg-subtle:          #7a6d5b !important;
  --color-fg-on-emphasis:     #1a1613 !important;

  /* ---- Borders ---- */
  --borderColor-default:      #3d3630 !important;
  --borderColor-muted:        #2e2823 !important;
  --borderColor-emphasis:     #5a4e42 !important;

  --color-border-default:     #3d3630 !important;
  --color-border-muted:       #2e2823 !important;
  --color-border-subtle:      rgba(62,54,48,0.4) !important;

  /* ---- Accent (brass) ---- */
  --color-accent-fg:          #c9a84c !important;  /* brass */
  --color-accent-emphasis:    #c9a84c !important;
  --color-accent-muted:       rgba(201,168,76,0.25) !important;
  --color-accent-subtle:      rgba(201,168,76,0.12) !important;

  --fgColor-accent:           #c9a84c !important;
  --bgColor-accent-muted:     rgba(201,168,76,0.15) !important;
  --bgColor-accent-emphasis:  #c9a84c !important;
  --borderColor-accent-muted: rgba(201,168,76,0.3) !important;
  --borderColor-accent-emphasis: #c9a84c !important;

  /* ---- Danger / red (old blood) ---- */
  --color-danger-fg:          #9b3a3a !important;  /* old blood */
  --color-danger-emphasis:    #9b3a3a !important;
  --color-danger-muted:       rgba(155,58,58,0.25) !important;
  --color-danger-subtle:      rgba(155,58,58,0.12) !important;

  --fgColor-danger:           #9b3a3a !important;
  --bgColor-danger-emphasis:  #9b3a3a !important;
  --bgColor-danger-muted:     rgba(155,58,58,0.15) !important;
  --borderColor-danger-muted: rgba(155,58,58,0.3) !important;
  --borderColor-danger-emphasis: #9b3a3a !important;

  /* ---- Success (tarnished brass-green) ---- */
  --color-success-fg:         #7a8a4a !important;
  --color-success-emphasis:   #7a8a4a !important;
  --color-success-muted:      rgba(122,138,74,0.25) !important;
  --color-success-subtle:     rgba(122,138,74,0.12) !important;

  --fgColor-success:          #7a8a4a !important;
  --bgColor-success-emphasis: #7a8a4a !important;
  --bgColor-success-muted:    rgba(122,138,74,0.15) !important;

  /* ---- Attention / warning (amber bone) ---- */
  --color-attention-fg:       #c9944c !important;
  --color-attention-emphasis: #c9944c !important;
  --color-attention-muted:    rgba(201,148,76,0.25) !important;
  --color-attention-subtle:   rgba(201,148,76,0.12) !important;

  --fgColor-attention:        #c9944c !important;
  --bgColor-attention-emphasis: #c9944c !important;

  /* ---- Done / purple (dried marrow) ---- */
  --color-done-fg:            #8b6b7a !important;
  --color-done-emphasis:      #8b6b7a !important;

  --fgColor-done:             #8b6b7a !important;
  --bgColor-done-emphasis:    #8b6b7a !important;

  /* ---- Sponsors / pink (faded blood) ---- */
  --color-sponsors-fg:        #a85a5a !important;
  --color-sponsors-emphasis:  #a85a5a !important;

  /* ---- Closed (old blood, dim) ---- */
  --fgColor-closed:           #7a3030 !important;
  --bgColor-closed-emphasis:  #7a3030 !important;

  /* ---- Open (brass) ---- */
  --fgColor-open:             #c9a84c !important;
  --bgColor-open-emphasis:    #c9a84c !important;

  /* ---- Neutral ---- */
  --bgColor-neutral-muted:    rgba(62,54,48,0.3) !important;
  --bgColor-neutral-emphasis: #5a4e42 !important;
  --fgColor-neutral:          #9e8e76 !important;

  /* ---- Header ---- */
  --header-bgColor:           #15120f !important;
  --header-fgColor:           #d4c8b0 !important;
  --header-borderColor-divider: #2e2823 !important;

  --color-header-bg:          #15120f !important;
  --color-header-text:        #d4c8b0 !important;
  --color-header-logo:        #d4c8b0 !important;

  /* ---- Sidebar / navigation ---- */
  --bgColor-nav:              #15120f !important;
  --color-sidenav-selectedBg: #2e2823 !important;

  /* ---- Buttons ---- */
  --button-default-bgColor-rest:    #2e2823 !important;
  --button-default-bgColor-hover:   #3d3630 !important;
  --button-default-bgColor-active:  #4a423a !important;
  --button-default-fgColor-rest:    #d4c8b0 !important;
  --button-default-borderColor-rest: #3d3630 !important;

  --button-primary-bgColor-rest:    #c9a84c !important;
  --button-primary-bgColor-hover:   #d4b55a !important;
  --button-primary-bgColor-active:  #b89840 !important;
  --button-primary-fgColor-rest:    #1a1613 !important;
  --button-primary-borderColor-rest: #c9a84c !important;

  --button-danger-bgColor-rest:     #2e2823 !important;
  --button-danger-fgColor-rest:     #9b3a3a !important;
  --button-danger-bgColor-hover:    #9b3a3a !important;
  --button-danger-fgColor-hover:    #d4c8b0 !important;

  --button-outline-bgColor-hover:   rgba(201,168,76,0.12) !important;
  --button-outline-fgColor-rest:    #c9a84c !important;

  /* ---- Tooltips ---- */
  --bgColor-emphasis:         #3d3630 !important;
  --tooltip-bgColor:          #3d3630 !important;
  --tooltip-fgColor:          #d4c8b0 !important;

  /* ---- Topicbar / labels ---- */
  --color-topic-tag-bg:       rgba(201,168,76,0.12) !important;
  --color-topic-tag-text:     #c9a84c !important;

  --label-bgColor:            #2e2823 !important;

  /* ---- Search ---- */
  --color-search-keyword-hl:  rgba(201,168,76,0.3) !important;

  /* ---- Diff ---- */
  --diffBlob-addition-bgColor-line:   rgba(122,138,74,0.12) !important;
  --diffBlob-addition-bgColor-word:   rgba(122,138,74,0.25) !important;
  --diffBlob-addition-bgColor-num:    rgba(122,138,74,0.08) !important;
  --diffBlob-addition-fgColor-num:    #9e8e76 !important;
  --diffBlob-deletion-bgColor-line:   rgba(155,58,58,0.12) !important;
  --diffBlob-deletion-bgColor-word:   rgba(155,58,58,0.25) !important;
  --diffBlob-deletion-bgColor-num:    rgba(155,58,58,0.08) !important;
  --diffBlob-deletion-fgColor-num:    #9e8e76 !important;
  --diffBlob-hunk-bgColor:            rgba(201,168,76,0.08) !important;
  --diffBlob-expander-iconColor:      #9e8e76 !important;

  --color-diff-blob-addition-bg:      rgba(122,138,74,0.12) !important;
  --color-diff-blob-deletion-bg:      rgba(155,58,58,0.12) !important;

  /* ---- Markdown / prose ---- */
  --color-prettylights-syntax-comment:            #7a6d5b !important;
  --color-prettylights-syntax-constant:           #c9a84c !important;
  --color-prettylights-syntax-entity:             #c9944c !important;
  --color-prettylights-syntax-storage-modifier:   #9b3a3a !important;
  --color-prettylights-syntax-entity-tag:         #7a8a4a !important;
  --color-prettylights-syntax-keyword:            #9b3a3a !important;
  --color-prettylights-syntax-string:             #7a8a4a !important;
  --color-prettylights-syntax-variable:           #c9944c !important;
  --color-prettylights-syntax-markup-heading:     #d4c8b0 !important;
  --color-prettylights-syntax-markup-bold:        #d4c8b0 !important;
  --color-prettylights-syntax-markup-italic:      #d4c8b0 !important;
  --color-prettylights-syntax-markup-inserted-bg: rgba(122,138,74,0.2) !important;
  --color-prettylights-syntax-markup-deleted-bg:  rgba(155,58,58,0.2) !important;
  --color-prettylights-syntax-string-regexp:      #c9a84c !important;
  --color-prettylights-syntax-sublimelinter-gutter-mark: #5a4e42 !important;
  --color-prettylights-syntax-brackethighlighter-unmatched: #9b3a3a !important;
  --color-prettylights-syntax-carriage-return-bg: #9b3a3a !important;

  /* ---- Code blocks ---- */
  --codeMirror-bgColor:       #15120f !important;
  --codeMirror-fgColor:       #d4c8b0 !important;
  --codeMirror-gutters-bgColor: #15120f !important;
  --codeMirror-gutterMarker-fgColor-default: #9e8e76 !important;
  --codeMirror-cursor-fgColor: #d4c8b0 !important;
  --codeMirror-activeline-bgColor: rgba(62,54,48,0.3) !important;
  --codeMirror-selection-bgColor: rgba(201,168,76,0.15) !important;
  --codeMirror-matchingBracket-fgColor: #c9a84c !important;
  --codeMirror-lines-bgColor: #15120f !important;

  /* ---- Timeline ---- */
  --color-timeline-badge-bg:  #2e2823 !important;
  --color-timeline-text:      #9e8e76 !important;

  /* ---- Avatars ---- */
  --avatar-borderColor:       #3d3630 !important;
  --avatar-bgColor:           #2e2823 !important;
  --avatar-shadow:            0 0 0 1px #3d3630 !important;

  /* ---- Counter badges ---- */
  --counter-bgColor:          #2e2823 !important;
  --counter-fgColor:          #d4c8b0 !important;
  --counterLabel-bgColor:     rgba(201,168,76,0.15) !important;
  --counterLabel-fgColor:     #c9a84c !important;

  /* ---- Selection ---- */
  --color-selection-bg:       rgba(201,168,76,0.2) !important;

  /* ---- Scrollbar ---- */
  --color-scrollbar-thumb-bg: #3d3630 !important;
  --color-scrollbar-track-bg: #1a1613 !important;

  /* ---- Shadow ---- */
  --shadow-resting-small:     0 1px 3px rgba(0,0,0,0.5) !important;
  --shadow-resting-medium:    0 3px 6px rgba(0,0,0,0.4) !important;
  --shadow-floating-large:    0 8px 24px rgba(0,0,0,0.5) !important;

  /* ---- Overlay ---- */
  --overlay-bgColor:          #211e1a !important;
  --overlay-borderColor:      #3d3630 !important;
  --overlay-shadow:           0 8px 24px rgba(0,0,0,0.5) !important;

  /* ---- Underline nav ---- */
  --underlineNav-borderColor-active: #c9a84c !important;

  /* ---- Control / inputs ---- */
  --control-bgColor-rest:     #211e1a !important;
  --control-bgColor-hover:    #2e2823 !important;
  --control-bgColor-active:   #3d3630 !important;
  --control-fgColor-rest:     #d4c8b0 !important;
  --control-borderColor-rest: #3d3630 !important;
  --control-borderColor-emphasis: #5a4e42 !important;

  --controlKnob-bgColor-rest: #3d3630 !important;
  --controlKnob-bgColor-checked: #1a1613 !important;
  --controlTrack-bgColor-rest: #2e2823 !important;
  --controlTrack-bgColor-checked: #c9a84c !important;

  /* ---- Markdown body ---- */
  --color-border-muted:       #2e2823 !important;

  /* ---- Segmented control / action bar buttons ---- */
  --controlKnob-fgColor-rest:          #d4c8b0 !important;
  --controlKnob-fgColor-checked:       #1a1613 !important;
  --control-checked-bgColor-rest:      #c9a84c !important;
  --control-checked-bgColor-hover:     #d4b55a !important;
  --control-checked-bgColor-active:    #b89840 !important;
  --control-checked-fgColor-rest:      #1a1613 !important;
  --control-checked-borderColor-rest:  #c9a84c !important;

  /* ---- Segmented control (file view Code/Blame/etc.) ---- */
  --segmentedControl-bgColor:                #211e1a !important;
  --segmentedControl-button-bgColor-active:  #3d3630 !important;
  --segmentedControl-button-bgColor-hover:   #2e2823 !important;
  --segmentedControl-button-selected-bgColor: #3d3630 !important;
  --segmentedControl-button-selected-fgColor: #d4c8b0 !important;
  --segmentedControl-button-fgColor:         #d4c8b0 !important;

  /* ---- Action list / menus ---- */
  --actionListItem-default-bgColor-hover:    #2e2823 !important;
  --actionListItem-default-bgColor-active:   #3d3630 !important;
  --actionListItem-default-fgColor:          #d4c8b0 !important;
  --actionListItem-danger-fgColor-hover:     #d4c8b0 !important;

  /* ---- Button icon colors ---- */
  --button-default-iconColor-rest:    #9e8e76 !important;
  --button-default-fgColor-hover:     #d4c8b0 !important;
  --button-default-fgColor-active:    #d4c8b0 !important;

  /* ---- Misc icon colors ---- */
  --fgColor-white:            #d4c8b0 !important;
  --color-fg-white:           #d4c8b0 !important;

  /* ---- Tag / token / label colors ---- */
  --label-fgColor:            #d4c8b0 !important;

  /* ---- Tree view / file explorer ---- */
  --treeViewItem-leadingVisual-iconColor-rest: #9e8e76 !important;

  /* ---- Page header ---- */
  --color-page-header-bg:     #1a1613 !important;

  /* ---- Announcement banner ---- */
  --banner-bgColor:           #211e1a !important;
  --banner-fgColor:           #d4c8b0 !important;
}

/* ---- Explicit overrides for elements that resist variables ---- */

/* Global header / nav bar */
.AppHeader,
.Header,
header[role="banner"],
nav.js-header-wrapper {
  background-color: #15120f !important;
  border-bottom-color: #2e2823 !important;
}

/* Repository tabs underline */
.UnderlineNav-item[aria-current="page"],
.UnderlineNav-item.selected {
  border-bottom-color: #c9a84c !important;
}

/* Repo file browser row hover */
.react-directory-row:hover,
div[data-testid="repos-file-tree-container"] [aria-selected="true"] {
  background-color: #2e2823 !important;
}

/* Markdown body */
.markdown-body {
  color: #d4c8b0 !important;
}

.markdown-body a {
  color: #c9a84c !important;
}

.markdown-body code,
.markdown-body pre {
  background-color: #15120f !important;
  border-color: #2e2823 !important;
}

.markdown-body blockquote {
  border-left-color: #3d3630 !important;
  color: #9e8e76 !important;
}

.markdown-body table th,
.markdown-body table td {
  border-color: #2e2823 !important;
}

.markdown-body table tr {
  background-color: #1a1613 !important;
  border-color: #2e2823 !important;
}

.markdown-body table tr:nth-child(2n) {
  background-color: #211e1a !important;
}

.markdown-body hr {
  background-color: #2e2823 !important;
}

.markdown-body h1,
.markdown-body h2,
.markdown-body h3,
.markdown-body h4,
.markdown-body h5,
.markdown-body h6 {
  color: #d4c8b0 !important;
  border-bottom-color: #2e2823 !important;
}

/* Flash banners */
.flash,
.flash-warn,
.flash-error,
.flash-success {
  background-color: #211e1a !important;
  border-color: #3d3630 !important;
}

/* Sidebar widgets */
.BorderGrid-cell {
  border-color: #2e2823 !important;
}

/* Contribution graph */
.ContributionCalendar-day[data-level="0"] { fill: #211e1a !important; }
.ContributionCalendar-day[data-level="1"] { fill: rgba(201,168,76,0.2) !important; }
.ContributionCalendar-day[data-level="2"] { fill: rgba(201,168,76,0.4) !important; }
.ContributionCalendar-day[data-level="3"] { fill: rgba(201,168,76,0.65) !important; }
.ContributionCalendar-day[data-level="4"] { fill: #c9a84c !important; }

/* Loading bar */
.turbo-progress-bar {
  background-color: #c9a84c !important;
}

/* Scrollbar styling for WebKit browsers */
::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

::-webkit-scrollbar-track {
  background: #1a1613;
}

::-webkit-scrollbar-thumb {
  background: #3d3630;
  border-radius: 5px;
  border: 2px solid #1a1613;
}

::-webkit-scrollbar-thumb:hover {
  background: #5a4e42;
}

/* Toggle switch knobs — keep visible (light on dark track) */
.ToggleSwitch .ToggleSwitch-knob,
[class*="ToggleSwitch"] [class*="knob"],
.toggle-switch-knob {
  background-color: #d4c8b0 !important;
}

/* Segmented control — the wrapper, pill/knob indicator, and all buttons */
segmented-control,
.SegmentedControl,
[class*="SegmentedControl"],
ul.SegmentedControl {
  background-color: #211e1a !important;
}

/* The selected pill/knob indicator (rendered as ::before on the list) */
.SegmentedControl::before,
ul.SegmentedControl::before,
segmented-control ul::before,
[class*="SegmentedControl"]::before {
  background-color: #3d3630 !important;
}

/* All buttons inside segmented controls */
.SegmentedControl-item,
.SegmentedControl-item button,
.SegmentedControl-item a,
.SegmentedControl button,
[class*="SegmentedControl"] button,
[class*="SegmentedControl"] a,
segmented-control button,
segmented-control a,
.react-code-view-header-element button,
.react-blob-header-edit-and-raw-actions button,
.react-blob-header-edit-and-raw-actions a {
  color: #d4c8b0 !important;
  background-color: transparent !important;
}

/* Selected segmented control button */
.SegmentedControl-item[aria-current="true"],
.SegmentedControl-item--selected,
.SegmentedControl-item[aria-current="true"] button,
.SegmentedControl-item--selected button,
.SegmentedControl-item[aria-current="true"] a,
.SegmentedControl-item--selected a,
.SegmentedControl-item[aria-current="true"] .Button,
.SegmentedControl-item--selected .Button,
[class*="SegmentedControl"] button[aria-current="true"],
[class*="SegmentedControl"] button[data-selected],
[class*="SegmentedControl"] a[aria-current="true"],
segmented-control button[aria-current="true"],
segmented-control a[aria-current="true"],
segmented-control [aria-current="true"],
li[aria-current="true"] button,
li.SegmentedControl-item--selected button {
  background-color: transparent !important;
  color: #d4c8b0 !important;
}

/* Nuclear option: any element inside a segmented control with inline bg */
segmented-control *,
.SegmentedControl *,
[class*="SegmentedControl--"] * {
  background-color: inherit !important;
}

/* Re-assert the wrapper background after the wildcard */
segmented-control,
.SegmentedControl,
[class*="SegmentedControl--"] {
  background-color: #211e1a !important;
}

/* Re-assert the pill background after the wildcard */
.SegmentedControl::before,
[class*="SegmentedControl"]::before,
segmented-control ul::before {
  background-color: #3d3630 !important;
}

/* Scoped controlKnob override for segmented controls */
segmented-control,
.SegmentedControl,
[class*="SegmentedControl"] {
  --controlKnob-bgColor-rest: #3d3630 !important;
  --controlKnob-bgColor-checked: #3d3630 !important;
  --controlKnob-fgColor-rest: #d4c8b0 !important;
  --segmentedControl-bgColor: #211e1a !important;
  --segmentedControl-button-selected-bgColor: #3d3630 !important;
  --bgColor-default: #211e1a !important;
}

/* Code button and similar action buttons */
.btn,
.btn-sm,
.btn-with-count,
.BtnGroup-item,
[class*="Button--secondary"],
[class*="Button--invisible"],
summary.btn {
  color: #d4c8b0 !important;
}

/* Ensure primary buttons keep dark text on brass */
.btn-primary,
[class*="Button--primary"] {
  color: #1a1613 !important;
  background-color: #c9a84c !important;
}

/* Dropdown carets and icons inside buttons */
.btn .octicon,
.btn-sm .octicon,
.BtnGroup-item .octicon,
summary.btn .octicon,
.btn .dropdown-caret,
summary .dropdown-caret {
  color: #9e8e76 !important;
}

/* File view header bar */
.react-code-view-header-element,
.Box-header,
.file-header {
  background-color: #211e1a !important;
  color: #d4c8b0 !important;
}

/* Breadcrumb path in file view */
.react-code-file-name-cell,
[class*="react-code-file-name"],
.js-path-segment,
.final-path {
  color: #d4c8b0 !important;
}

.js-path-segment a,
.final-path a {
  color: #c9a84c !important;
}

/* Code view line numbers and content */
.react-line-number,
.react-file-line {
  color: #d4c8b0 !important;
}

.react-line-number {
  color: #7a6d5b !important;
}

/* Raw/Copy/Download buttons */
[data-testid="raw-button"],
[data-testid="copy-button"],
[data-testid="download-button"] {
  color: #d4c8b0 !important;
}

/* Sticky header in file view */
.react-code-view-header-element--sticky {
  background-color: #211e1a !important;
}

/* Focus ring */
*:focus-visible {
  outline-color: #c9a84c !important;
  box-shadow: 0 0 0 3px rgba(201,168,76,0.3) !important;
}
`;

  GM_addStyle(css);
})();
