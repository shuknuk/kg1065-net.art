'use strict';

// 1. Page elements and the information held during this visit.
const title = document.getElementById('title');
const message = document.getElementById('message');
const mode = document.getElementById('mode');
const choices = document.getElementById('choices');
const actions = document.getElementById('actions');
const backButton = document.getElementById('route-back');
const archive = document.getElementById('archive');
const fileArea = document.getElementById('field');
const fileCount = document.getElementById('count');
const desktopStatus = document.getElementById('desktop-status');
const recordLabel = document.getElementById('record-label');
const recordTitle = document.getElementById('inference');
const recordEvidence = document.getElementById('evidence');
const recordPath = document.getElementById('record-path');
const challengeButton = document.getElementById('challenge');

let records = [];
let selectedRecordId = null;
let nextRecordId = 1;
let pageHistory = [];
const maximumRecords = 24;

// 2. Story navigation. Decisions are not filed until an ending is reached.
function setWallpaper(name) {
  document.body.dataset.wallpaper = name;
}

function showStoryPage(pageName) {
  const page = storyPages[pageName];

  setWallpaper(page.wallpaper);
  title.textContent = page.title;
  message.textContent = page.text;

  if (pageName === 'home') {
    mode.textContent = '01 / a quiet request';
  } else {
    mode.textContent = 'permission wizard / step ' + (pageHistory.length - 1);
  }

  choices.replaceChildren();

  for (const option of page.options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = option.label;
    button.addEventListener('click', function () {
      followChoice(option.next);
    });
    choices.appendChild(button);
  }

  choices.hidden = false;
  actions.hidden = true;
  backButton.hidden = pageHistory.length < 2;
  title.focus();
}

function followChoice(destination) {
  if (storyPages[destination]) {
    pageHistory.push(destination);
    showStoryPage(destination);
  } else {
    finishStory(destination);
  }
}

function startAgain() {
  document.body.classList.remove('observed');
  pageHistory = ['home'];
  showStoryPage('home');
}

function goBack() {
  if (pageHistory.length < 2) {
    return;
  }

  pageHistory.pop();
  const previousPage = pageHistory[pageHistory.length - 1];
  showStoryPage(previousPage);
}

function describeDecisionRoute() {
  const visitedTitles = [];

  for (const pageName of pageHistory) {
    visitedTitles.push(storyPages[pageName].title);
  }

  return visitedTitles.join(' → ');
}

function finishStory(endingName) {
  const ending = storyEndings[endingName];
  const decisionRoute = describeDecisionRoute();
  pageHistory = [];

  setWallpaper(ending.wallpaper);
  title.textContent = ending.title;
  message.textContent = ending.text;
  choices.replaceChildren();
  choices.hidden = true;
  actions.hidden = false;
  backButton.hidden = true;
  archive.hidden = false;

  if (ending.erase) {
    clearRecords();
  }

  if (ending.noFile) {
    document.body.classList.remove('observed');
    mode.textContent = 'permission wizard / no file created';
    showRecord(null);
    recordTitle.textContent = 'No new record.';
    recordEvidence.textContent = ending.text;
  } else {
    document.body.classList.add('observed');
    mode.textContent = 'permission wizard / decision filed';
    saveRecord(ending, decisionRoute);
  }

  title.focus();

  if (ending.inspect) {
    openWindow('archive');
  }
}

// 3. Records and the Properties panel.
function recordNumber(id) {
  return String(id).padStart(2, '0');
}

function updateSelectedFile() {
  const fileButtons = fileArea.querySelectorAll('.trace');

  for (const button of fileButtons) {
    const isSelected = Number(button.dataset.id) === selectedRecordId;
    button.setAttribute('aria-pressed', String(isSelected));
  }
}

function showRecord(record) {
  recordPath.textContent = '';
  recordPath.hidden = true;
  challengeButton.hidden = true;

  if (record === null) {
    selectedRecordId = null;
    recordLabel.textContent = 'unwritten / unclassified';
    recordTitle.textContent = 'Nothing to interpret.';
    recordEvidence.textContent = 'The page is waiting for an answer.';
  } else {
    selectedRecordId = record.id;
    let status = record.kind;

    if (record.disputed) {
      status = 'interpretation withdrawn';
      recordTitle.textContent = 'Correction filed.';
      recordEvidence.textContent =
        'You challenged the page. Its claim has been withdrawn; the crossed trace marks the correction. You can erase this record too.';
    } else {
      recordTitle.textContent = record.title;
      recordEvidence.textContent = record.evidence;
      challengeButton.hidden = !record.correctable;
    }

    recordLabel.textContent =
      'trace ' + recordNumber(record.id) + ' / ' + status;

    if (record.path) {
      recordPath.textContent = 'Decision route: ' + record.path;
      recordPath.hidden = false;
    }
  }

  updateSelectedFile();
}

function makeFileButton(record) {
  const button = document.createElement('button');
  button.type = 'button';
  button.classList.add('trace', record.kind);
  button.dataset.id = record.id;

  let label = 'Trace ' + record.id + ', ' + record.kind;

  if (record.disputed) {
    button.classList.add('disputed');
    button.textContent = '×';
    label += ', interpretation withdrawn';
  } else {
    button.textContent = recordNumber(record.id);
  }

  button.setAttribute('aria-label', label);
  button.addEventListener('click', function () {
    showRecord(record);
  });

  return button;
}

function drawRecords() {
  fileArea.replaceChildren();

  let countLabel = 'traces';
  let statusLabel = 'records';
  if (records.length === 1) {
    countLabel = 'trace';
    statusLabel = 'record';
  }
  fileCount.textContent = recordNumber(records.length) + ' ' + countLabel;

  if (records.length === 0) {
    desktopStatus.textContent = 'Guest · memory empty';
    const emptyMessage = document.createElement('p');
    emptyMessage.className = 'empty';
    emptyMessage.textContent = 'Nothing filed. Yet.';
    fileArea.appendChild(emptyMessage);
  } else {
    desktopStatus.textContent = 'Guest · ' + records.length + ' ' + statusLabel;

    for (const record of records) {
      fileArea.appendChild(makeFileButton(record));
    }
  }

  updateSelectedFile();
}

function saveRecord(ending, decisionRoute) {
  let kind = 'remember';
  if (ending.seconds) {
    kind = 'temporary';
  }

  const record = {
    id: nextRecordId,
    kind: kind,
    title: ending.claim,
    evidence: ending.evidence,
    path: decisionRoute,
    disputed: ending.disputed === true,
    correctable: ending.correctable !== false,
    timer: null
  };

  nextRecordId += 1;
  records.push(record);

  // Keep long visits from filling the desktop with unlimited files.
  if (records.length > maximumRecords) {
    const oldestRecord = records.shift();
    clearTimeout(oldestRecord.timer);
  }

  showRecord(record);
  drawRecords();

  if (ending.seconds) {
    record.timer = setTimeout(function () {
      expireRecord(record.id, ending.receipt === true);
    }, ending.seconds * 1000);
  }
}

function findRecord(id) {
  for (const record of records) {
    if (record.id === id) {
      return record;
    }
  }

  return null;
}

function challengeRecord() {
  const record = findRecord(selectedRecordId);
  if (record === null) {
    return;
  }

  record.disputed = true;
  showRecord(record);
  drawRecords();
  fileArea.querySelector('[data-id="' + record.id + '"]').focus();
}

function clearRecords() {
  for (const record of records) {
    clearTimeout(record.timer);
  }

  records = [];
  nextRecordId = 1;
  showRecord(null);
  drawRecords();
}

function eraseAndStartAgain() {
  clearRecords();
  startAgain();
  message.textContent =
    'The record is empty. You do not owe the page another answer.';
}

// 4. Expiry. A receipt replaces the old file so its contents are discarded.
function makeEmptyReceipt(id) {
  return {
    id: id,
    kind: 'receipt',
    title: 'An empty receipt.',
    evidence:
      'A permitted file expired. Its answer and interpretation are gone.',
    path: '',
    disputed: false,
    correctable: false,
    timer: null
  };
}

function expireRecord(id, keepReceipt) {
  const focusedElement = document.activeElement;
  const focusedFileIsExpiring = focusedElement.dataset.id === String(id);
  const focusedCorrectionIsExpiring =
    selectedRecordId === id && focusedElement === challengeButton;
  const remainingRecords = [];
  let receipt = null;

  for (const record of records) {
    if (record.id !== id) {
      remainingRecords.push(record);
    } else if (keepReceipt) {
      receipt = makeEmptyReceipt(id);
      remainingRecords.push(receipt);
    }
  }

  records = remainingRecords;

  if (selectedRecordId === id) {
    if (keepReceipt) {
      showRecord(receipt);
    } else {
      showRecord(null);
      recordTitle.textContent = 'Lease expired.';
      recordEvidence.textContent =
        'The temporary answer, route, and interpretation have been removed.';
    }
  }

  drawRecords();

  if (focusedFileIsExpiring || focusedCorrectionIsExpiring) {
    title.focus();
  }
}

// 5. Connect the permanent buttons, then show the first story page.
backButton.addEventListener('click', goBack);
challengeButton.addEventListener('click', challengeRecord);
document.getElementById('another').addEventListener('click', startAgain);
document.getElementById('erase').addEventListener('click', eraseAndStartAgain);
startAgain();
