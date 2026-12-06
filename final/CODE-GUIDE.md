# How A Small Permission works

This project uses HTML for the desktop, CSS for its appearance, and JavaScript for its behavior. There is no framework, build step, server, or database.

## Start here

1. `index.html` contains the windows, permanent buttons, and file Properties panel.
2. `js/story.js` contains the story's wording and choices.
3. `js/windows.js` handles the desktop shortcuts, Start menu, and window movement.
4. `js/script.js` connects story decisions to the interface and records.
5. `css/style.css` styles the desktop, fonts, files, and wallpapers.

The scripts load in that order at the end of the HTML. The story data and desktop functions are available before the main script starts the experience.

## Following a choice

`storyPages.home` is the first page. Each page has a title, text, wallpaper name, and options. An option has two named properties:

```js
{ label: 'Remember this moment', next: 'keep' }
```

`label` is the button's text. `next` names another page or an ending. `followChoice()` checks which it is. `showStoryPage()` changes the visible text and makes the new buttons.

To add a choice, add an option to a page and create its destination in `storyPages` or `storyEndings`. Keep destination names unique across those two objects.

## Going back

`pageHistory` is a list of visited page names. `goBack()` removes the last name and shows the preceding page. Choosing a page does not create a file. `finishStory()` creates a file only when an ending allows it.

## Records

`records` is a list of the files created during the visit. `saveRecord()` adds a file. `drawRecords()` turns that list into file buttons. Selecting a file calls `showRecord()`, which fills the Properties panel. `challengeRecord()` marks an interpretation as withdrawn. `clearRecords()` cancels file timers and empties the list.

The list disappears on reload. The project does not use browser storage or send decisions to a server.

## Timed files

An ending's `seconds` property sets its lifetime. `setTimeout()` calls `expireRecord()` after that many seconds. If `receipt` is true, expiry replaces the original file with an empty receipt. Otherwise the file is removed. The old answer, interpretation, and decision route are not copied into the receipt.

## Wallpapers

Every story page and ending names its wallpaper in `story.js`. `setWallpaper()` puts that name on the HTML body. CSS rules such as `body[data-wallpaper='dusk']` draw the matching background.

## Moving windows

This is the most advanced part of the project, so it lives separately in `windows.js`.

- `makeWindowMovable()` connects the pointer and keyboard events for one window.
- `startDragging()` remembers where the pointer grabbed the title bar.
- `continueDragging()` subtracts that offset from the pointer's new position.
- `placeWindow()` limits the position so the title bar stays reachable.
- `prepareWindowForMoving()` changes a window from the page layout to a fixed position. A blank placeholder keeps the other window from jumping.
- `bringWindowForward()` changes stacking order when a window is selected.

Pointer capture keeps a drag working when the pointer moves outside the title bar. Focus a title bar and use arrow keys to move it with the keyboard; Shift increases the distance.

## Useful names to search for

| To change… | Look for… |
| --- | --- |
| A story sentence or button | `storyPages` in `story.js` |
| A final result or file lifetime | `storyEndings` in `story.js` |
| What appears in Properties | `showRecord()` |
| The maximum number of files | `maximumRecords` |
| What happens when time runs out | `expireRecord()` |
| Start menu or minimize behavior | `windows.js`, section 1 |
| Dragging behavior | `windows.js`, sections 2 and 3 |
