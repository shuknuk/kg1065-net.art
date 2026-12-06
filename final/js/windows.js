'use strict';

// 1. Open, minimize, and bring windows to the front.
const desktopWindows = document.querySelectorAll('.window');
const startButton = document.getElementById('start');
const startMenu = document.getElementById('start-menu');
const aboutButton = document.getElementById('about-button');

function bringWindowForward(activeWindow) {
  for (const desktopWindow of desktopWindows) {
    if (desktopWindow === activeWindow) {
      desktopWindow.style.zIndex = '10';
    } else {
      desktopWindow.style.zIndex = '2';
    }
  }
}

function closeStartMenu() {
  startMenu.hidden = true;
  startButton.setAttribute('aria-expanded', 'false');
}

function openWindow(id) {
  const desktopWindow = document.getElementById(id);
  desktopWindow.hidden = false;
  closeStartMenu();
  bringWindowForward(desktopWindow);

  const heading = desktopWindow.querySelector('h1, h2');
  if (heading) {
    heading.setAttribute('tabindex', '-1');
    heading.focus();
  }
}

function minimizeWindow(id) {
  document.getElementById(id).hidden = true;
  let shortcut = document.querySelector('[data-open="' + id + '"]');

  if (shortcut === null) {
    shortcut = aboutButton;
  }

  shortcut.focus();
}

function toggleStartMenu() {
  if (startMenu.hidden) {
    startMenu.hidden = false;
    startButton.setAttribute('aria-expanded', 'true');
  } else {
    closeStartMenu();
  }
}

function closeWithEscape(event) {
  if (event.key !== 'Escape') {
    return;
  }

  if (!document.getElementById('about').hidden) {
    minimizeWindow('about');
  } else if (!startMenu.hidden) {
    closeStartMenu();
    startButton.focus();
  }
}

// 2. Position windows. Keep the title bar above the taskbar and on screen.
const bottomSpace = 74;

function placeWindow(desktopWindow, left, top) {
  const width = desktopWindow.getBoundingClientRect().width;
  const maximumLeft = Math.max(0, window.innerWidth - width);
  const maximumTop = Math.max(0, window.innerHeight - bottomSpace);

  if (left < 0) {
    left = 0;
  } else if (left > maximumLeft) {
    left = maximumLeft;
  }

  if (top < 0) {
    top = 0;
  } else if (top > maximumTop) {
    top = maximumTop;
  }

  desktopWindow.style.left = left + 'px';
  desktopWindow.style.top = top + 'px';
}

function prepareWindowForMoving(desktopWindow) {
  if (desktopWindow.dataset.floating === 'true') {
    return;
  }

  const position = desktopWindow.getBoundingClientRect();

  // Leave its space in the layout so the other window does not jump.
  if (desktopWindow.parentElement.tagName === 'MAIN') {
    const placeholder = document.createElement('div');
    const margin = parseFloat(getComputedStyle(desktopWindow).marginTop);
    placeholder.className = 'window-placeholder';
    placeholder.style.height = position.height + margin + 'px';
    placeholder.setAttribute('aria-hidden', 'true');
    desktopWindow.before(placeholder);
  }

  desktopWindow.style.position = 'fixed';
  desktopWindow.style.width = position.width + 'px';
  desktopWindow.style.maxWidth = 'calc(100vw - 12px)';
  desktopWindow.style.margin = '0';
  desktopWindow.dataset.floating = 'true';
  placeWindow(desktopWindow, position.left, position.top);
}

// 3. Dragging and arrow-key movement belong to each window's title bar.
function makeWindowMovable(desktopWindow) {
  const titleBar = desktopWindow.querySelector('.titlebar');
  const windowName = titleBar.querySelector('span').textContent.trim();
  let drag = null;

  titleBar.tabIndex = 0;
  titleBar.setAttribute(
    'aria-label',
    windowName + ' title bar. Drag to move, or use arrow keys.'
  );

  function startDragging(event) {
    // A title-bar button should minimize the window, not start a drag.
    if (event.target.closest('button') || event.button !== 0) {
      return;
    }

    event.preventDefault();
    prepareWindowForMoving(desktopWindow);
    bringWindowForward(desktopWindow);

    const position = desktopWindow.getBoundingClientRect();
    drag = {
      pointerId: event.pointerId,
      offsetX: event.clientX - position.left,
      offsetY: event.clientY - position.top
    };

    desktopWindow.classList.add('dragging');
    titleBar.setPointerCapture(event.pointerId);
  }

  function continueDragging(event) {
    if (drag === null || drag.pointerId !== event.pointerId) {
      return;
    }

    const left = event.clientX - drag.offsetX;
    const top = event.clientY - drag.offsetY;
    placeWindow(desktopWindow, left, top);
  }

  function stopDragging() {
    drag = null;
    desktopWindow.classList.remove('dragging');
  }

  function moveWithKeyboard(event) {
    if (event.target !== titleBar) {
      return;
    }

    let horizontalMovement = 0;
    let verticalMovement = 0;
    let distance = 10;

    if (event.shiftKey) {
      distance = 40;
    }

    if (event.key === 'ArrowLeft') {
      horizontalMovement = -distance;
    } else if (event.key === 'ArrowRight') {
      horizontalMovement = distance;
    } else if (event.key === 'ArrowUp') {
      verticalMovement = -distance;
    } else if (event.key === 'ArrowDown') {
      verticalMovement = distance;
    } else {
      return;
    }

    event.preventDefault();
    prepareWindowForMoving(desktopWindow);
    bringWindowForward(desktopWindow);

    const position = desktopWindow.getBoundingClientRect();
    placeWindow(
      desktopWindow,
      position.left + horizontalMovement,
      position.top + verticalMovement
    );
  }

  desktopWindow.addEventListener('pointerdown', function () {
    bringWindowForward(desktopWindow);
  });
  desktopWindow.addEventListener('focusin', function () {
    bringWindowForward(desktopWindow);
  });
  titleBar.addEventListener('pointerdown', startDragging);
  titleBar.addEventListener('pointermove', continueDragging);
  titleBar.addEventListener('pointerup', stopDragging);
  titleBar.addEventListener('pointercancel', stopDragging);
  titleBar.addEventListener('lostpointercapture', stopDragging);
  titleBar.addEventListener('keydown', moveWithKeyboard);
}

function keepWindowsOnScreen() {
  for (const desktopWindow of desktopWindows) {
    if (desktopWindow.dataset.floating === 'true' && !desktopWindow.hidden) {
      const position = desktopWindow.getBoundingClientRect();
      placeWindow(desktopWindow, position.left, position.top);
    }
  }
}

// 4. Connect the desktop shortcuts, taskbar, and title bars.
for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', function () {
    openWindow(button.dataset.open);
  });
}

for (const button of document.querySelectorAll('[data-close]')) {
  button.addEventListener('click', function () {
    minimizeWindow(button.dataset.close);
  });
}

aboutButton.addEventListener('click', function () {
  openWindow('about');
});
document.getElementById('start-about').addEventListener('click', function () {
  openWindow('about');
});
startButton.addEventListener('click', toggleStartMenu);
document.addEventListener('keydown', closeWithEscape);
window.addEventListener('resize', keepWindowsOnScreen);

for (const desktopWindow of desktopWindows) {
  makeWindowMovable(desktopWindow);
}
