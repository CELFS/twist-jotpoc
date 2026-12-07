# Changelog

## 2.0.0 - Unreleased

- Sign translation and learning requests with the paired device key and require AI access to be enabled for that device in Twist Balance.

## 1.1.9 - Unreleased

- Insert blank lines or new information blocks between adjacent memo blocks and preserve the blank lines when reopening a memo. Match the main site’s rounded-square insert button.
- Drop information blocks at the pointer release position and undo each move independently.

## 1.1.8 - Unreleased

- Show memo activity dots beside the selected date and in the calendar, and replace the date drawer with a Twill-style calendar popover.

## 1.1.7 - Unreleased

- Remove the Android tap highlight and move mobile settings and account shortcuts to the left of the top bar.

## 1.1.6 - Unreleased

- Keep JotPoc running when its macOS window closes and restore the main panel from the Dock, including from the floating entry.

## 1.1.5 - Unreleased

- Translate with Enter and insert a new line with Shift+Enter. Align translation actions, scrolling, and the settings card with Twill.

## 1.1.4 - Unreleased

- Install macOS updates from Settings and restart JotPoc, including when the installer changes for the same version.

## 1.1.3 - Unreleased

- Align the memo editor and its rich-text dependencies with the main site for information block editing, caret placement, and empty-line insertion.

## 1.1.2 - Unreleased

- Detect updates by installer SHA-256 on all platforms, including rebuilds with the same display version.

## 1.1.1 - Unreleased

- Wrap editor formatting controls across rows and use the main site's optional title field for daily memos.
- Use an icon for manual memo saves and match the main site’s autosave delay and status indicators.
- Keep the information block insert icon visible on empty lines.
- Align authorization details with Twill and use the available width for the account and update cards.

## 1.1.0 - Unreleased

- Keep the caret inside newly inserted memo information blocks and refresh their source choices as presets load.
- Check for desktop updates in Settings and download the matching macOS, Windows, or Linux installer.
- Match the installed macOS icon to the development app and preserve the window control and tab order in narrow windows.

## 1.0.31 - Unreleased

- Download Android updates in Settings and open the system installer from the card or completion notification.

## 1.0.30 - Unreleased

- Refresh the app version and available device details when restoring a TwistBalance session.

## 1.0.29 - Unreleased

- Show the authorization ID and last use in account settings.

## 1.0.27 - Unreleased

- Align the JotPoc app icon with Twill and include the branded launcher icon in Android installers.

## 1.0.26 - Unreleased

- Build Android installers in parallel by architecture and sync all selected packages to TwistBalance together after successful builds. Validate package sizes before upload and report separate Windows and Linux compilation and packaging times.

## 1.0.25 - Unreleased

- Build and publish affected platforms independently, with cached dependencies and optional single-platform rebuilds.

## 1.0.24 - Unreleased

- Build desktop and signed Android packages on each push to main and synchronize individual downloads to TwistBalance.

## 1.0.23 - Unreleased

- Browse and filter webpage underlines and excerpts in Marks. Navigate by source from the sidebar.

## 1.0.22 - Unreleased

- Open translation history records in the main workspace with loading feedback, and place Translation before Collections in the tab bar.
- Use neutral gray surfaces for workspaces, fields, and sidebar selections while keeping orange interaction accents.
- Distinguish memo information blocks in both themes and allow copying and folding them in preview.
- Limit text selection to fields and readable content across the main and Mini windows.

## 1.0.21 - Unreleased

- Apply Twill’s orange palette in both themes and distinguish saved translations with a solid yellow star.
- Fill the available workspace height when editing memos and notes.

## 1.0.20 - Unreleased

- Use compact controls, field spacing, and editor typography across the main and Mini windows.
- Add a persistent text size setting for the application.

## 1.0.19 - Unreleased

- Open saved web notes in a formatted reading view with their source and date, and return to reading after editing.

## 1.0.18 - Unreleased

- Make memo previews read-only and share undo, redo, and formatting controls with the note editor.
- Extend the sidebar to the bottom of the window and group account and settings actions in the lower corner.

## 1.0.17 - Unreleased

- Compact all four workspace sidebars and adapt the main and Mini panels to the available width.
- Refine collection counts, group folding, and content panel corners.

## 1.0.16 - Unreleased

- Show request errors in a shared notification center, clear recovered connection errors, and refresh memo permissions when returning to the app.

## 1.0.15 - Unreleased

- Resize the sidebar by dragging the divider and remember its width separately for the main and Mini windows.

## 1.0.14 - Unreleased

- Align workspace tabs with the content panel as the right sidebar opens and closes.

## 1.0.13 - Unreleased

- Use shared loading skeletons in workspace pages and compact sidebar histories.

## 1.0.12 - Unreleased

- Slide the sidebar in from the right and open settings or account directly from its footer.

## 1.0.11 - Unreleased

- Group memo and note histories by date, browse web collections by source, and show local and collected translations in the translation sidebar.

## 1.0.10 - Unreleased

- Browse memo, note, and translation history in a responsive workspace sidebar.
- Access settings and account management from the sidebar.

## 1.0.9 - Unreleased

- Use compact workspace tabs joined to the content panel in the main and mini windows.
- Retry reading saved credentials when the system credential store is unavailable, and show when account authorization must be renewed.

## 1.0.8 - Unreleased

- Follow the system appearance by default or choose a light or dark theme for the main window, mini panel, floating toolbar, and docked handle.
- Restore the minus icon for collapsing the window and align the floating toolbar on first open on macOS.

## 1.0.7 - Unreleased

- Added an in-window settings page accessible from the header and floating toolbar.
- Added workspace and pin controls to the floating toolbar. It stays within the display, can hide at screen edges, and reappears on hover.
- Updated the window and toolbar styling and clarified the controls for switching to the mini panel or collapsing to the toolbar.
- Kept the macOS title bar integrated when switching window modes.

## 1.0.6 - Unreleased

- Added a header settings button for language selection before and after connecting.

- Keep the collapsed entry at its fixed size and move it directly on macOS to avoid edge tiling.

- Rounded the floating entry and added a gradient border. Expanding restores the previous desktop window mode and size, including the integrated macOS title bar.

## 1.0.5 - Unreleased

- Aligned the account connection card with Twill and added the TwistBalance icon as a direct link to the main site.

## 1.0.4 - Unreleased

- Reduced the initial desktop window to 520 × 380 and aligned the macOS title bar controls with the application toolbar.
- Distinguished the toolbar and workspace with background colors, centered the connection controls, and disabled text selection on buttons.

## 1.0.3 - Unreleased

- Integrated macOS window controls into the application header.
- Added terminal diagnostics for failed account connections and session restoration.

## 1.0.2 - Unreleased

- Enabled system-browser opening for HTTP and HTTPS source links in collections and dictionary entries.

## 1.0.1 - 2026-11-12

### Added

- Added JotPoc device authorization, session restoration, cancellation, revocation, and native credential storage.
- Added native authenticated HTTP with account-change cancellation and credential-expiration handling.
- Reused the TwistBalance memo editor, custom extensions, calendar, formatting, source blocks, linked notes, and preview behavior.
- Added account-specific memo drafts, autosave, exact-operation retries, permission checks, history, and explicit conflict resolution.
- Added URL-based note history, creation, editing, classification, deletion, and durable drafts.
- Reused translation streaming, model selection, dictionary, analysis, comparison, local history, versions, and cloud collection features.
- Added web collection browsing, editing, deletion, and linked-note navigation.
- Added translation, memo, and note workspace tabs with preserved state across window-mode transitions.
- Added Simplified Chinese and English messages for the connected workspace.
- Added scoped memo and note detail reads in the accompanying TwistBalance service integration.

### Verification status

- Frontend type checking and production bundling pass.
- Memo save regression checks cover concurrent typing, lost acknowledgements, cloud conflicts, refresh races, remote deletion, and account switching.
- Updated native builds, deployed-service authorization, external source opening, and target-platform runtime validation remain release requirements.

## 1.0.0 - 2026-11-12

### Added

- Established the Tauri 2, React, TypeScript, and Vite application foundation.
- Added a native desktop shell with full-window, compact-panel, and collapsed floating-entry modes.
- Added floating-entry dragging and desktop always-on-top controls.
- Added separate in-session geometry for each desktop window mode and restoration after failed transitions.
- Added a system-browser entry to TwistBalance.
- Added Simplified Chinese and English UI message catalogs.
- Added the feather-and-document application icon and platform icon assets.
- Added English setup, build, architecture, and language-convention documentation.

### Fixed

- Supplied the application icon required by Tauri context generation to resolve the native compilation failure.
