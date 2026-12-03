// ==UserScript==
// @name         Ossuary for Wikipedia
// @namespace    https://github.com/endsouls/ossuary
// @version      1.0.0
// @description  Ossuary dark theme for Wikipedia — bone, old blood, and brass
// @author       endsouls
// @match        https://*.wikipedia.org/*
// @match        https://*.wiktionary.org/*
// @match        https://*.wikimedia.org/*
// @match        https://*.mediawiki.org/*
// @match        https://*.wikibooks.org/*
// @match        https://*.wikiquote.org/*
// @match        https://*.wikisource.org/*
// @match        https://*.wikinews.org/*
// @match        https://*.wikiversity.org/*
// @match        https://*.wikivoyage.org/*
// @match        https://*.wikidata.org/*
// @grant        GM_addStyle
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(function() {
    'use strict';

    /*
     * Ossuary Palette
     * ───────────────
     * Crypt:          #15120f   (deepest background)
     * Ash:            #1a1613   (primary background)
     * Charred:        #211e1a   (elevated surfaces)
     * Grave Dust:     #3d3630   (borders, subtle bg)
     * Worn Stone:     #5a4e42   (muted text, dividers)
     * Weathered Bone: #9e8e76   (secondary text)
     * Bone:           #d4c8b0   (primary text)
     * Brass:          #c9a84c   (links, accents)
     * Old Blood:      #9b3a3a   (emphasis, warnings)
     * Faded Blood:    #a85a5a   (hover states)
     * Tarnished:      #7a8a4a   (success, green accents)
     * Amber Bone:     #c9944c   (secondary accent)
     * Dried Marrow:   #8b6b7a   (purple accent)
     */

    GM_addStyle(`

/* ============================================================
   OSSUARY FOR WIKIPEDIA
   A dark theme for Wikimedia sites
   ============================================================ */

/* === FORCE DARK MODE — override native night mode prefs === */
html, html[class*="skin-theme-clientpref"] {
    color-scheme: dark !important;
}

/* === ROOT / HTML / BODY === */
html {
    background-color: #15120f !important;
}

body {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

/* === PAGE CONTAINER (Vector 2022) === */
.mw-page-container,
.mw-page-container-inner {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

/* === HEADER === */
.vector-header,
.vector-sticky-header,
.mw-header,
#mw-head,
.vector-header-container {
    background-color: #15120f !important;
    border-bottom-color: #3d3630 !important;
}

/* Sticky header */
.vector-sticky-header-visible .vector-sticky-header {
    background-color: #15120f !important;
    border-bottom: 1px solid #3d3630 !important;
}

/* === MAIN CONTENT === */
#content,
.mw-body,
#mw-content-text,
.mw-parser-output,
.vector-body {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

#bodyContent {
    color: #d4c8b0 !important;
}

/* === SIDEBAR / NAVIGATION === */
.vector-main-menu,
.vector-main-menu-container,
#mw-panel,
.vector-pinnable-element,
#vector-main-menu-pinned-container,
.vector-main-menu-landmark {
    background-color: #1a1613 !important;
}

.vector-main-menu .vector-menu-content,
.vector-main-menu .vector-menu-heading,
#mw-panel .portal .body,
.sidebar-toc {
    background-color: #1a1613 !important;
    color: #9e8e76 !important;
}

/* Sidebar links */
.vector-main-menu a,
#mw-panel a {
    color: #c9a84c !important;
}

.vector-main-menu a:hover,
#mw-panel a:hover {
    color: #d4c8b0 !important;
}

/* Menu headings */
.vector-menu-heading,
.vector-menu-heading-label,
.vector-pinnable-header-label {
    color: #9e8e76 !important;
}

/* === TABLE OF CONTENTS === */
.sidebar-toc,
.vector-toc,
#vector-toc-pinned-container,
.vector-toc .vector-toc-contents {
    background-color: #1a1613 !important;
    border-color: #3d3630 !important;
}

.sidebar-toc .sidebar-toc-link,
.vector-toc .vector-toc-link {
    color: #9e8e76 !important;
}

.sidebar-toc .sidebar-toc-link:hover,
.vector-toc .vector-toc-link:hover {
    color: #c9a84c !important;
}

/* Active TOC item */
.sidebar-toc .sidebar-toc-list-item-active > .sidebar-toc-link,
.vector-toc .sidebar-toc-list-item-active > .sidebar-toc-link {
    color: #c9a84c !important;
    border-left-color: #c9a84c !important;
}

.sidebar-toc .sidebar-toc-link::before,
.vector-toc .sidebar-toc-numb {
    color: #5a4e42 !important;
}

/* === PAGE TOOLS (right sidebar) === */
#vector-page-tools-pinned-container,
.vector-page-tools-landmark,
.vector-page-tools {
    background-color: #1a1613 !important;
}

.vector-page-tools a {
    color: #c9a84c !important;
}

.vector-page-tools a:hover {
    color: #d4c8b0 !important;
}

/* === TABS (Read / Edit / View History) === */
.vector-menu-tabs,
.vector-menu-tabs .mw-list-item,
.mw-body .vector-menu-tabs a,
#p-views a,
#p-namespaces a,
.vector-tabs a {
    color: #9e8e76 !important;
    background-color: transparent !important;
}

.vector-menu-tabs .mw-list-item.selected a,
.vector-menu-tabs .selected a,
#p-views li.selected a,
#p-namespaces li.selected a {
    color: #c9a84c !important;
    border-bottom-color: #c9a84c !important;
}

.vector-menu-tabs a:hover,
#p-views a:hover,
#p-namespaces a:hover {
    color: #d4c8b0 !important;
}

/* === LINKS === */
a,
a:visited,
.mw-parser-output a,
.mw-body a {
    color: #c9a84c !important;
}

a:hover,
.mw-parser-output a:hover,
.mw-body a:hover {
    color: #d4c8b0 !important;
}

/* Red links (missing pages) */
a.new,
.mw-parser-output a.new {
    color: #a85a5a !important;
}

a.new:hover {
    color: #9b3a3a !important;
}

/* External links */
a.external,
.mw-parser-output a.external {
    color: #c9a84c !important;
}

/* interwiki and category links */
a.extiw,
.catlinks a {
    color: #c9a84c !important;
}

/* === HEADINGS === */
h1, h2, h3, h4, h5, h6,
.mw-heading,
.mw-heading h2,
.mw-heading h3,
#firstHeading,
.mw-first-heading {
    color: #d4c8b0 !important;
    border-bottom-color: #3d3630 !important;
}

/* Section edit links */
.mw-editsection a {
    color: #9e8e76 !important;
}

.mw-editsection a:hover {
    color: #c9a84c !important;
}

/* === SEARCH === */
#simpleSearch,
#searchInput,
.cdx-text-input__input,
.vector-search-box-input,
.cdx-search-input .cdx-text-input__input,
.vector-search-box .cdx-text-input__input,
input[type="search"] {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.cdx-text-input__input::placeholder,
.vector-search-box-input::placeholder,
input[type="search"]::placeholder {
    color: #5a4e42 !important;
}

.cdx-text-input__input:focus,
.vector-search-box-input:focus {
    border-color: #c9a84c !important;
    box-shadow: none !important;
}

/* Search suggestions dropdown */
.cdx-menu,
.cdx-menu__list-item,
.cdx-typeahead-search__search-footer,
.suggestions,
.suggestions-results,
.suggestions-result,
.vector-search-box-show .cdx-menu {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.cdx-menu__list-item--highlighted,
.cdx-menu__list-item:hover,
.suggestions-result-current {
    background-color: #3d3630 !important;
    color: #d4c8b0 !important;
}

.cdx-typeahead-search__search-footer:hover {
    background-color: #3d3630 !important;
}

.cdx-search-result-title__match {
    font-weight: bold;
    color: #c9a84c !important;
}

/* === TABLES — wikitable, infobox, navbox === */
table,
.wikitable,
table.wikitable {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.wikitable th,
table.wikitable th {
    background-color: #15120f !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.wikitable td,
table.wikitable td {
    border-color: #3d3630 !important;
}

.wikitable tr:nth-child(even) {
    background-color: #1a1613 !important;
}

/* Infobox */
.infobox,
table.infobox {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.infobox th,
.infobox td {
    border-color: #3d3630 !important;
}

.infobox th,
.infobox .infobox-label {
    color: #9e8e76 !important;
}

.infobox td,
.infobox .infobox-data {
    color: #d4c8b0 !important;
}

.infobox caption,
.infobox .infobox-title,
.infobox .infobox-above,
.infobox .fn {
    color: #d4c8b0 !important;
    background-color: #15120f !important;
}

.infobox .infobox-header {
    background-color: #15120f !important;
    color: #d4c8b0 !important;
}

.infobox .infobox-image {
    background-color: #211e1a !important;
}

/* Navbox */
.navbox,
table.navbox,
.navbox-inner {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

.navbox-title,
.navbox .navbox-title {
    background-color: #15120f !important;
    color: #d4c8b0 !important;
}

.navbox-group {
    background-color: #15120f !important;
    color: #9e8e76 !important;
    border-color: #3d3630 !important;
}

.navbox-list,
.navbox-subgroup {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

.navbox-even {
    background-color: #1a1613 !important;
}

.navbox-odd {
    background-color: #211e1a !important;
}

/* Sidebar boxes (like those on portal pages) */
table.sidebar,
.sidebar {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

/* Succession boxes */
.succession-box,
.s-bef, .s-ttl, .s-aft {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

/* === MESSAGE BOXES (ambox, tmbox, etc.) === */
.ambox,
.tmbox,
.ombox,
.cmbox,
.fmbox,
.imbox,
.mbox-small,
table.ambox,
table.tmbox {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #d4c8b0 !important;
}

.ambox .mbox-text,
.tmbox .mbox-text {
    color: #d4c8b0 !important;
}

/* Cleanup/maintenance tags */
.hatnote,
.dablink,
.rellink {
    color: #9e8e76 !important;
    font-style: italic;
}

/* === CATEGORIES === */
.catlinks,
#catlinks,
.mw-normal-catlinks {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #9e8e76 !important;
}

.catlinks a {
    color: #c9a84c !important;
}

/* === FOOTER === */
#footer,
.vector-footer,
footer.mw-footer {
    background-color: #15120f !important;
    color: #5a4e42 !important;
    border-top-color: #3d3630 !important;
}

#footer a,
.vector-footer a,
footer.mw-footer a {
    color: #9e8e76 !important;
}

#footer a:hover,
footer.mw-footer a:hover {
    color: #c9a84c !important;
}

/* Footer info (last edited, etc.) */
#footer-info,
#footer-info li {
    color: #5a4e42 !important;
}

/* === TABLE OF CONTENTS (classic inline) === */
.toc,
#toc,
.tocnumber,
.toctext {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #d4c8b0 !important;
}

.toc a,
#toc a {
    color: #c9a84c !important;
}

.toc .toctitle h2,
#toc .toctitle h2 {
    color: #d4c8b0 !important;
}

/* === THUMBNAILS / IMAGES === */
.thumbinner,
.thumb,
.thumbcaption {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #9e8e76 !important;
}

.thumbborder {
    border-color: #3d3630 !important;
}

/* Gallery */
.gallerybox .thumb {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

.gallerytext {
    color: #9e8e76 !important;
}

li.gallerybox div.thumb {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

/* === REFERENCES / CITATIONS === */
.reflist,
.references,
ol.references {
    color: #9e8e76 !important;
}

.reference a,
sup.reference a,
.reflist a {
    color: #c9944c !important;
}

.reference a:hover,
.reflist a:hover {
    color: #c9a84c !important;
}

cite,
cite a {
    color: #9e8e76 !important;
}

cite a:hover {
    color: #c9a84c !important;
}

/* Reference tooltip popups */
.mwe-popups,
.mwe-popups-container {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #d4c8b0 !important;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.5) !important;
}

.mwe-popups .mwe-popups-extract {
    color: #d4c8b0 !important;
}

.mwe-popups-title {
    color: #d4c8b0 !important;
}

/* === FORMS / INPUTS / BUTTONS === */
input,
textarea,
select,
.cdx-text-input__input,
.oo-ui-inputWidget-input {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

input:focus,
textarea:focus,
select:focus {
    border-color: #c9a84c !important;
    outline-color: #c9a84c !important;
}

button,
input[type="submit"],
input[type="button"],
.cdx-button,
.mw-ui-button {
    background-color: #3d3630 !important;
    color: #d4c8b0 !important;
    border-color: #5a4e42 !important;
}

button:hover,
input[type="submit"]:hover,
.cdx-button:hover,
.mw-ui-button:hover {
    background-color: #5a4e42 !important;
    color: #d4c8b0 !important;
}

/* Primary buttons */
.cdx-button--action-progressive,
.mw-ui-progressive,
.cdx-button--weight-primary {
    background-color: #9b3a3a !important;
    color: #d4c8b0 !important;
    border-color: #9b3a3a !important;
}

.cdx-button--action-progressive:hover,
.mw-ui-progressive:hover {
    background-color: #a85a5a !important;
    border-color: #a85a5a !important;
}

/* Destructive buttons */
.cdx-button--action-destructive,
.mw-ui-destructive {
    background-color: #9b3a3a !important;
    color: #d4c8b0 !important;
}

/* === DIFF VIEWER === */
.diff-context {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

.diff-deletedline,
td.diff-deletedline {
    background-color: rgba(155, 58, 58, 0.15) !important;
    border-color: #9b3a3a !important;
}

.diff-addedline,
td.diff-addedline {
    background-color: rgba(122, 138, 74, 0.15) !important;
    border-color: #7a8a4a !important;
}

.diffchange {
    color: #d4c8b0 !important;
}

.diff-deletedline .diffchange {
    background-color: rgba(155, 58, 58, 0.3) !important;
    color: #a85a5a !important;
}

.diff-addedline .diffchange {
    background-color: rgba(122, 138, 74, 0.3) !important;
    color: #7a8a4a !important;
}

td.diff-marker {
    color: #5a4e42 !important;
}

/* Column headers in diff */
td.diff-otitle,
td.diff-ntitle {
    background-color: #15120f !important;
    color: #9e8e76 !important;
}

/* === EDIT PAGE === */
.wikiEditor-ui,
.wikiEditor-ui-toolbar {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

.wikiEditor-ui-toolbar .group {
    border-color: #3d3630 !important;
}

#wpTextbox1,
.wikiEditor-ui-text textarea {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

/* Edit summary */
#wpSummary,
.mw-summary-preset {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

/* Edit notices */
.mw-editnotice {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    color: #d4c8b0 !important;
}

/* === SPECIAL PAGES === */
/* Recent changes, watchlist, contributions */
.mw-changeslist-line,
.mw-contributions-list li {
    color: #d4c8b0 !important;
}

.mw-changeslist-date,
.mw-changeslist-separator {
    color: #5a4e42 !important;
}

/* Special page lists */
.mw-spcontent {
    color: #d4c8b0 !important;
}

/* === PREFERENCES / SPECIAL:PREFERENCES === */
#mw-prefs-form fieldset,
.oo-ui-panelLayout-framed {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

.oo-ui-labelWidget {
    color: #d4c8b0 !important;
}

/* === PORTABLE INFOBOX (Fandom-style, some wikis) === */
.pi-header,
.pi-title {
    background-color: #15120f !important;
    color: #d4c8b0 !important;
}

.pi-data,
.pi-data-value,
.pi-data-label {
    border-color: #3d3630 !important;
}

/* === COLLAPSIBLE ELEMENTS === */
.mw-collapsible-toggle,
.mw-collapsible-toggle a {
    color: #9e8e76 !important;
}

.mw-collapsible-toggle a:hover {
    color: #c9a84c !important;
}

/* === CONTENT NOTICES / BANNERS === */
#siteNotice,
#centralNotice,
.siteNotice {
    background-color: #211e1a !important;
    color: #d4c8b0 !important;
}

/* Protection indicators */
.mw-indicator {
    color: #9e8e76 !important;
}

/* === CODE / PRE / SYNTAX === */
pre,
code,
.mw-code,
.mw-highlight {
    background-color: #15120f !important;
    color: #d4c8b0 !important;
    border-color: #3d3630 !important;
}

/* === BLOCKQUOTES === */
blockquote {
    border-left-color: #c9a84c !important;
    color: #9e8e76 !important;
}

/* === HORIZONTAL RULES === */
hr {
    border-color: #3d3630 !important;
}

/* === LISTS (dt/dd in content) === */
dt {
    color: #d4c8b0 !important;
    font-weight: bold;
}

dd {
    color: #d4c8b0 !important;
}

/* === USER MENU / PERSONAL TOOLS === */
#p-personal,
.vector-user-links,
.vector-user-menu,
.vector-menu-content {
    background-color: #15120f !important;
}

.vector-user-links a,
#p-personal a {
    color: #c9a84c !important;
}

/* User menu dropdowns */
.vector-menu-content,
.vector-dropdown-content,
.vector-menu-content-list {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

.vector-menu-content a,
.vector-dropdown-content a {
    color: #c9a84c !important;
}

.vector-menu-content a:hover,
.vector-dropdown-content a:hover {
    background-color: #3d3630 !important;
    color: #d4c8b0 !important;
}

/* === APPEARANCE MENU (font size / width toggles) === */
.vector-appearance,
#vector-appearance-pinned-container {
    background-color: #1a1613 !important;
}

.cdx-toggle-switch__label,
.cdx-radio__label {
    color: #d4c8b0 !important;
}

/* === SCROLLBARS === */
* {
    scrollbar-color: #3d3630 #1a1613;
    scrollbar-width: thin;
}

::-webkit-scrollbar {
    width: 10px;
    height: 10px;
    background-color: #1a1613;
}

::-webkit-scrollbar-thumb {
    background-color: #3d3630;
    border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
    background-color: #5a4e42;
}

/* === SELECTION === */
::selection {
    background-color: rgba(201, 168, 76, 0.3) !important;
    color: #d4c8b0 !important;
}

::-moz-selection {
    background-color: rgba(201, 168, 76, 0.3) !important;
    color: #d4c8b0 !important;
}

/* === MISC OVERRIDES === */
/* Ensure no white backgrounds leak through */
.mw-body-content,
.mw-content-ltr,
.mw-content-rtl {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

/* Page title area */
.mw-page-title-main,
.mw-page-title-namespace {
    color: #d4c8b0 !important;
}

/* Disambiguation / short description */
.mw-page-title-main + .wikibase-entitytermsview-heading-description,
.shortdescription {
    color: #9e8e76 !important;
}

/* Page information line (last edited, etc.) */
#footer-info-lastmod,
#lastmod {
    color: #5a4e42 !important;
}

/* Coordinates (on geo articles) */
#coordinates {
    color: #9e8e76 !important;
}

/* Portal boxes */
.portal-column,
.noviewer {
    background-color: #211e1a !important;
}

/* Math equations (keep white for legibility) */
img.mwe-math-fallback-image-inline,
img.mwe-math-fallback-image-display {
    filter: invert(0.85) hue-rotate(180deg) !important;
}

/* === VECTOR 2022 SPECIFIC — pinnable elements === */
.vector-pinnable-header {
    border-bottom-color: #3d3630 !important;
}

.vector-pinnable-header-label {
    color: #9e8e76 !important;
}

.vector-pinnable-header-toggle-button {
    color: #c9a84c !important;
}

.vector-pinnable-header-toggle-button:hover {
    color: #d4c8b0 !important;
}

/* === VECTOR LEGACY (2010) SUPPORT === */
body.skin-vector-legacy #mw-head,
body.skin-vector-legacy #mw-panel {
    background-color: #15120f !important;
}

body.skin-vector-legacy #content {
    background-color: #1a1613 !important;
    border-color: #3d3630 !important;
}

body.skin-vector-legacy .vectorTabs span,
body.skin-vector-legacy .vectorTabs a {
    background-color: #1a1613 !important;
    color: #9e8e76 !important;
}

body.skin-vector-legacy .vectorTabs .selected span,
body.skin-vector-legacy .vectorTabs .selected a {
    color: #c9a84c !important;
}

/* === POPUPS (page previews) === */
.mwe-popups {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.6) !important;
}

.mwe-popups .mwe-popups-extract p {
    color: #d4c8b0 !important;
}

.mwe-popups-title {
    color: #d4c8b0 !important;
}

.mwe-popups .mwe-popups-settings-icon {
    filter: invert(0.7) !important;
}

/* Popups triangle */
.mwe-popups.mwe-popups-is-not-tall .mwe-popups-extract + footer,
.mwe-popups.flipped-y .mwe-popups-extract + footer {
    background-color: #211e1a !important;
}

/* === TALK / DISCUSSION PAGES === */
.ext-discussiontools-init-replylink-buttons a {
    color: #c9a84c !important;
}

.ext-discussiontools-init-section-bar {
    background-color: #211e1a !important;
    border-color: #3d3630 !important;
}

/* === MOBILE ADJUSTMENTS (Minerva skin) === */
body.skin-minerva {
    background-color: #1a1613 !important;
    color: #d4c8b0 !important;
}

body.skin-minerva .header-container {
    background-color: #15120f !important;
}

body.skin-minerva .last-modified-bar {
    background-color: #211e1a !important;
    color: #5a4e42 !important;
}

/* === ICONS / SVG FILTERS === */
/* Invert dark icons for visibility */
.vector-icon,
.cdx-icon,
.mw-ui-icon::before {
    filter: invert(0.7) sepia(0.2) !important;
}

`);
})();
