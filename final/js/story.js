// Story content only. Each option names the next page or ending.
// Change the wording, choices, or wallpaper here without editing the interaction code.

const storyPages = {
  home: {
    title: 'May I keep one small thing?',
    text: 'Just this click. I promise.',
    options: [
      {
        label: 'Remember this moment',
        next: 'keep'
      },
      {
        label: 'Only for a little while',
        next: 'lease'
      },
      {
        label: 'You decide what it means',
        next: 'delegate'
      },
      {
        label: "I'd rather leave no trace",
        next: 'boundary'
      }
    ],
    wallpaper: 'meadow'
  },
  keep: {
    title: 'Which part should I keep?',
    text: 'The answer, or what I think is behind it?',
    options: [
      {
        label: 'Only what I actually clicked',
        next: 'literal'
      },
      {
        label: 'Tell me what you think it means',
        next: 'interpret'
      }
    ],
    wallpaper: 'meadow'
  },
  literal: {
    title: 'A fact. Nothing more?',
    text: 'I can file your answer without attaching a personality to it.',
    options: [
      {
        label: 'Yes. Save only the fact',
        next: 'fact'
      },
      {
        label: 'Actually, show me your guess',
        next: 'interpret'
      },
      {
        label: 'Cancel without saving',
        next: 'cancel'
      }
    ],
    wallpaper: 'paper'
  },
  interpret: {
    title: 'You want to be remembered.',
    text: 'That is my guess. You asked me to keep a moment, so I made it into a preference.',
    options: [
      {
        label: 'Keep the guess beside my answer',
        next: 'guess'
      },
      {
        label: 'Keep the answer. Reject the guess.',
        next: 'rejected'
      },
      {
        label: 'Neither. Cancel the file',
        next: 'cancel'
      }
    ],
    wallpaper: 'radar'
  },
  lease: {
    title: 'How long is a little while?',
    text: 'A temporary file should have an ending you can see.',
    options: [
      {
        label: '20 seconds',
        next: 'shortLease'
      },
      {
        label: '40 seconds',
        next: 'longLease'
      },
      {
        label: 'Until I change my mind',
        next: 'until'
      }
    ],
    wallpaper: 'dusk'
  },
  shortLease: {
    title: 'Twenty seconds. Then what?',
    text: 'The countdown starts only when you finish this choice.',
    options: [
      {
        label: 'Delete the answer and its interpretation',
        next: 'shortClean'
      },
      {
        label: 'Keep a blank receipt after it expires',
        next: 'shortReceipt'
      },
      {
        label: 'Cancel without saving',
        next: 'cancel'
      }
    ],
    wallpaper: 'dusk'
  },
  longLease: {
    title: 'Forty seconds. Then what?',
    text: 'More time does not have to mean more permission.',
    options: [
      {
        label: 'Delete everything when time is up',
        next: 'longClean'
      },
      {
        label: 'Keep a blank receipt after it expires',
        next: 'longReceipt'
      },
      {
        label: 'Cancel without saving',
        next: 'cancel'
      }
    ],
    wallpaper: 'night'
  },
  until: {
    title: 'Who gets the last word?',
    text: 'The file can stay for this visit, but it still does not own the meaning of your answer.',
    options: [
      {
        label: 'Save the answer without a guess',
        next: 'fact'
      },
      {
        label: 'Let the page attach a guess',
        next: 'guess'
      },
      {
        label: 'Cancel without saving',
        next: 'cancel'
      }
    ],
    wallpaper: 'dusk'
  },
  delegate: {
    title: 'I could make a profile.',
    text: 'It would be based on the choices inside this little desktop. That is not much evidence.',
    options: [
      {
        label: 'Show me the profile first',
        next: 'preview'
      },
      {
        label: 'Let me write the conclusion',
        next: 'self'
      },
      {
        label: 'Withdraw that permission',
        next: 'boundary'
      }
    ],
    wallpaper: 'network'
  },
  preview: {
    title: 'Profile: comfortable with uncertainty.',
    text: 'I made that up because you asked me to decide. One request is doing a lot of work here.',
    options: [
      {
        label: 'File it as an unproven guess',
        next: 'profile'
      },
      {
        label: 'File a correction instead',
        next: 'correction'
      },
      {
        label: 'Discard this profile',
        next: 'cancel'
      }
    ],
    wallpaper: 'radar'
  },
  self: {
    title: 'What should the record say?',
    text: 'You can describe this choice without describing your whole self.',
    options: [
      {
        label: '“I was curious about the page.”',
        next: 'curious'
      },
      {
        label: '“I was testing the controls.”',
        next: 'testing'
      },
      {
        label: 'I do not want a record after all',
        next: 'cancel'
      }
    ],
    wallpaper: 'paper'
  },
  boundary: {
    title: 'No new record. Understood.',
    text: 'You can leave the existing files alone, clear them, or look at what is already here.',
    options: [
      {
        label: 'Leave the earlier files alone',
        next: 'leave'
      },
      {
        label: 'Erase all earlier files too',
        next: 'clear'
      },
      {
        label: 'Inspect the existing archive',
        next: 'inspect'
      }
    ],
    wallpaper: 'shore'
  }
};

const storyEndings = {
  fact: {
    title: 'One answer. No portrait.',
    text: 'The file contains a choice, not an explanation of who made it.',
    claim: 'You asked to keep one moment.',
    evidence:
      'Recorded fact: you chose to remember this moment. No personality claim is attached.',
    correctable: false,
    wallpaper: 'paper'
  },
  guess: {
    title: 'A guess has been filed.',
    text: 'The file keeps the answer and the leap the page made from it. You can still dispute it in Properties.',
    claim: 'You want to be remembered.',
    evidence:
      'Unproven interpretation: a request to keep this moment means you prefer to be remembered. You allowed the guess to be filed, not proved.',
    wallpaper: 'radar'
  },
  rejected: {
    title: 'The answer stays. The guess goes.',
    text: 'The correction is part of the record. The page does not get to quietly restore its claim.',
    claim: 'Interpretation rejected.',
    evidence:
      'You kept the answer but rejected the claim that it describes a lasting preference.',
    disputed: true,
    wallpaper: 'shore'
  },
  shortClean: {
    title: 'This file has 20 seconds.',
    text: 'Its answer and interpretation will both disappear.',
    claim: 'A moment on loan.',
    evidence:
      'You allowed this file to exist for 20 seconds. That limit is not evidence of hesitation.',
    seconds: 20,
    correctable: false,
    wallpaper: 'dusk'
  },
  longClean: {
    title: 'This file has 40 seconds.',
    text: 'Its answer and interpretation will both disappear.',
    claim: 'A longer loan. The same boundary.',
    evidence: 'You allowed 40 seconds. More time grants no extra meaning.',
    seconds: 40,
    correctable: false,
    wallpaper: 'night'
  },
  shortReceipt: {
    title: '20 seconds, then a blank receipt.',
    text: 'You explicitly allowed a receipt to remain. It will retain no answer, route, or interpretation.',
    claim: 'Temporary permission, receipt requested.',
    evidence:
      'This answer expires in 20 seconds. Only an empty receipt will remain afterward.',
    seconds: 20,
    receipt: true,
    correctable: false,
    wallpaper: 'dusk'
  },
  longReceipt: {
    title: '40 seconds, then a blank receipt.',
    text: 'The answer will go. An empty receipt will stay until you erase it.',
    claim: 'Temporary permission, receipt requested.',
    evidence:
      'This answer expires in 40 seconds. The remaining receipt will contain no answer, route, or interpretation.',
    seconds: 40,
    receipt: true,
    correctable: false,
    wallpaper: 'night'
  },
  profile: {
    title: 'A profile, with almost no evidence.',
    text: 'Look in Properties. The confident sentence is still only a guess.',
    claim: 'You are comfortable with uncertainty.',
    evidence:
      'Unproven interpretation: asking the page to decide means you tolerate uncertainty. The page has no basis for extending that beyond this interaction.',
    wallpaper: 'network'
  },
  correction: {
    title: 'Your correction is the record.',
    text: 'The profile was rejected before it could become an accepted description.',
    claim: 'The profile was not accepted.',
    evidence:
      'You reviewed the invented profile and asked for a correction instead.',
    disputed: true,
    wallpaper: 'shore'
  },
  curious: {
    title: 'Your words have been filed.',
    text: 'The page has kept the explanation you selected without adding its own.',
    claim: '“I was curious about the page.”',
    evidence:
      'Visitor-selected explanation of this interaction. It is not a general personality assessment.',
    correctable: false,
    wallpaper: 'meadow'
  },
  testing: {
    title: 'A test, not a confession.',
    text: 'Trying a button does not have to reveal something about the person clicking it.',
    claim: '“I was testing the controls.”',
    evidence:
      'Visitor-selected explanation: this interaction was a test of the controls.',
    correctable: false,
    wallpaper: 'paper'
  },
  cancel: {
    title: 'Unfinished. Unsaved.',
    text: 'The pending route has been discarded. Earlier files have not changed.',
    noFile: true,
    wallpaper: 'shore'
  },
  leave: {
    title: 'Nothing new to keep.',
    text: 'No new file was made. Earlier files still follow the permissions you gave them.',
    noFile: true,
    wallpaper: 'shore'
  },
  clear: {
    title: 'An empty desktop memory.',
    text: 'Earlier files and their timers have been erased. Refusal did not create another record.',
    noFile: true,
    erase: true,
    wallpaper: 'meadow'
  },
  inspect: {
    title: 'Look without adding anything.',
    text: 'My Records is open. Inspecting it creates no new file.',
    noFile: true,
    inspect: true,
    wallpaper: 'night'
  }
};
