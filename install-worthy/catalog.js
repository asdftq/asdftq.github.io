// This is the only file to edit when a project or platform link changes.
// Product icons live in ./icons and should match the published app artwork.
// Add another item to `links` when a project becomes available on iOS,
// Android, another browser, or the web. Set `visible` to false to stage it.
window.INSTALL_WORTHY_CATALOG = [
  {
    id: "plushie-studio",
    shortName: "Plushie Studio",
    name: "Plushie Studio: 3D Play",
    icon: "icons/plushie-studio.png",
    description: "Play with Mochi, a soft 3D plushie you can squeeze, stretch, and pose on iPhone and iPad.",
    firstStep: "Start with Mochi. Drag a paw, then let go to watch it settle back into place.",
    details: "Record up to 60 seconds of play, turn the camera as you replay it, and save a silent video from your favorite angle. Mochi is free. Unlock more friends with tickets or get access to the collection with a Plushie Club subscription.",
    resources: [
      { label: "Official website", url: "https://plushiestudio.app/" },
      { label: "Support", url: "https://plushiapi.asdftq.com/support" },
      { label: "App privacy", url: "https://plushiapi.asdftq.com/privacy" },
      { label: "Terms of use", url: "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/" }
    ],
    visible: true,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6821730596?utm_source=asdftq&utm_medium=catalog&utm_campaign=plushie-studio&utm_content=catalog" }]
  },
  {
    id: "tokbgm",
    shortName: "TokBGM",
    name: "TokBGM: Sound Countdown",
    icon: "icons/tokbgm.png",
    description: "Get into position before your sound begins, with a 0–30 second countdown and individually selectable cues.",
    firstStep: "Paste a public TikTok post link for a sound you have permission to play, choose a delay, then start the countdown.",
    details: "Adjust music and cue volume, choose a starting point, loop for another take, and revisit local sound history. An internet connection and an available source are required. Other apps and iOS can interrupt playback.",
    guideUrl: "https://www.asdftq.com/tokbgm/",
    releaseStatus: "in-review",
    visible: false,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6829609860?utm_source=asdftq&utm_medium=catalog&utm_campaign=tokbgm&utm_content=catalog" }]
  },
  {
    id: "equilzer",
    name: "Audio Equalizer for Tabs",
    icon: "icons/equilzer.png",
    description: "Make voices clearer, boost bass or turn up a quiet video with a 10-band audio equalizer for one Chrome tab.",
    firstStep: "Play a video and click the extension in the toolbar. Try Clear Voice, then click Compare original to hear the difference.",
    title: "Audio Equalizer for Tabs — 10-Band EQ for Chrome",
    preview: { version: "0.4.1", alt: "Clear Voice preset, strength slider and 10-band equalizer for one Chrome tab" },
    help: [
      ["How do I make dialogue easier to hear?", "Try Clear Voice or Dialogue Boost and adjust Strength as the video plays. For finer control, choose Custom EQ and adjust individual frequencies."],
      ["Does this change the sound of other tabs?", "Only tabs you activate are affected. Use the power switch to stop processing and return to normal playback. Your audio stays in Chrome."],
      ["Why won’t the equalizer start?", "Open a regular website in Chrome 116 or later and start playback there. Chrome blocks audio capture on its internal pages and in the Chrome Web Store."]
    ],
    resources: [{ label: "Extension privacy", url: "https://gist.github.com/flrngel/048fca0d13d02a104c44fdacc1b05c62" }],
    visible: true,
    links: [
      {
        platform: "Chrome",
        action: "Add to Chrome",
        url: "https://chromewebstore.google.com/detail/gicbonipopekbhmcblkphkakdddcipfd"
      }
    ]
  },
  {
    id: "focus-lane",
    name: "Block Websites by URL",
    icon: "icons/focus-lane.png",
    description: "Block entire websites or just one section in Chrome. Turn blocking on to close tabs as they load a matching URL.",
    firstStep: "Right-click the toolbar icon and choose Options to edit the starter list. Click the icon to turn blocking on or off.",
    title: "Block Websites by URL — Website Blocker for Chrome",
    preview: { version: "4.3.1", alt: "Website blocking turned on with an editable list of sites and URL phrases" },
    help: [
      ["Can I block just part of a site?", "Yes. Add youtube.com/shorts to block Shorts and keep other videos available. Remove any rule for the whole site first. Paste multiple rules on separate lines."],
      ["Why is a blocked tab still open?", "Turning blocking on leaves open tabs alone. When you visit or reload a matching address, the extension closes that tab. Click the toolbar icon again to pause blocking."],
      ["Where does my block list go?", "The extension checks addresses in your browser. Chrome can sync your rules and switch setting between signed-in browsers. The developer never receives your browsing history."]
    ],
    resources: [{ label: "Extension privacy", url: "https://www.asdftq.com/focus-lane-privacy/" }],
    visible: true,
    links: [
      {
        platform: "Chrome",
        action: "Add to Chrome",
        url: "https://chromewebstore.google.com/detail/oogmofejcfflglfjhhpgmilhohnfckcb"
      }
    ]
  },
  {
    id: "right-click-share",
    name: "Share from the Right-Click Menu",
    icon: "icons/right-click-share.png",
    description: "Open the macOS Share menu from Chrome. Send links, selected text and images with AirDrop or an app on your Mac.",
    firstStep: "Right-click a link or image and choose Share. If you see a preview, click Share again. Pick a destination in the system menu.",
    title: "Share from the Right-Click Menu — macOS Sharing in Chrome",
    preview: { version: "0.1.11", alt: "Chrome’s Share command and the macOS Share menu with a PNG ready for AirDrop, Messages or Notes" },
    help: [
      ["How do I share just a quote?", "Select the words on the page. Right-click the selection, choose Share and pick a destination in your device’s share menu."],
      ["Can I send an image as a file?", "Yes, when the site allows direct access and your device supports the file. The extension can also send accessible audio and video files up to 45 MiB."],
      ["Does this work outside macOS?", "On other devices that support web sharing, Chrome opens the system share menu. Your device decides which apps can receive the item. Available apps vary by file type. If a file can’t be shared, try sharing the page link."]
    ],
    resources: [
      { label: "Sharing guide", url: "https://www.asdftq.com/right-click-share/" },
      { label: "Support", url: "https://www.asdftq.com/right-click-share/support.html" },
      { label: "Extension privacy", url: "https://www.asdftq.com/right-click-share/privacy.html" }
    ],
    visible: true,
    links: [
      {
        platform: "Chrome",
        action: "Add to Chrome",
        url: "https://chromewebstore.google.com/detail/hbmhdadlnipjfaihpdfjpknbmdfnjhnd"
      }
    ]
  },
  {
    id: "quietsense",
    shortName: "dB Now",
    name: "dB Now: Decibel Meter",
    icon: "icons/quietsense.png",
    description: "See how loud it is on your iPhone. Try three free sound checks, up to 60 seconds each, and keep your results.",
    firstStep: "Allow microphone access to see the live sound level. Tap Mark to remember a moment or Finish to compare checks.",
    details: "Watch live dBA, average and maximum levels. Recording is off by default. In version 2.1 and later, tap Record to save a clip on your iPhone, then replay it in History. Pro is required to measure after three free checks. Saved results and CSV export stay available.",
    guideUrl: "https://www.asdftq.com/quietsense/",
    visible: true,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6771237461?utm_source=asdftq&utm_medium=catalog&utm_campaign=quietsense&utm_content=catalog" }]
  },
  {
    id: "jet-lag-bye",
    shortName: "Jet Lag Bye",
    name: "Jet Lag Bye: Travel Sleep Plan",
    icon: "icons/jet-lag-bye.png",
    description: "Follow a travel sleep plan with clearly named city clocks, optional reminders, and a saved itinerary. Your first complete plan is free.",
    firstStep: "Open Jet Lag Bye, enter your route and ticket times, and confirm your usual sleep hours to create your first free itinerary.",
    details: "Plan one-way or round-trip travel with clearly labeled local times for sleep, light, and caffeine. Save a full-plan image to Photos or revisit saved plans on your device. Additional plans are available through a Single Trip Plan purchase or Annual Unlimited. Jet Lag Bye provides general educational guidance, not medical advice.",
    guideUrl: "https://www.asdftq.com/JetLagBye/",
    visible: true,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6747702706?utm_source=asdftq&utm_medium=catalog&utm_campaign=jet-lag-bye&utm_content=catalog" }]
  },
  {
    id: "timerbar",
    shortName: "TimerBar",
    name: "TimerBar: Presentation Timer",
    icon: "icons/timerbar.png",
    description: "Keep presentations, meetings, and focus sessions on time with a fullscreen clock and a live progress bar.",
    firstStep: "Open TimerBar, choose a duration or end time, and start your timer.",
    details: "Set a timer by duration or end time, pause or restart it, and optionally show remaining time. TimerBar+ adds premium themes, fonts, and colors. Available for iPhone and iPad.",
    guideUrl: "https://www.asdftq.com/timerbar/",
    visible: true,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6744717499?utm_source=asdftq&utm_medium=catalog&utm_campaign=timerbar&utm_content=catalog" }]
  },
  {
    id: "spinhop",
    shortName: "SpinHop",
    name: "SpinHop: One Tap, Big Leaps",
    icon: "icons/spinhop.png",
    description: "Ride a spinning platform, time your tap, and leap toward your next landing.",
    firstStep: "Open SpinHop, start a run, and tap when you are ready to leap to the next spinner.",
    details: "SpinHop is a one-tap arcade game for iPhone and iPad with local progress, characters, and seeded challenges. It is free to play with advertising and optional one-time purchases. Remove Ads stops automatic between-run ads; optional rewarded videos remain available by choice. Purchases do not change jump physics.",
    guideUrl: "https://www.asdftq.com/spinhop/",
    visible: true,
    links: [{ platform: "iOS", action: "Get on the App Store", url: "https://apps.apple.com/app/id6809077488?utm_source=asdftq&utm_medium=catalog&utm_campaign=spinhop&utm_content=catalog" }]
  }
];
