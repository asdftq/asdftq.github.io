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
    name: "Equilzer",
    icon: "icons/equilzer.png",
    description: "Fix web audio with clear presets, safe output boost, and a full 10-band EQ.",
    firstStep: "Start audio in a normal tab, then click the Equilzer toolbar icon.",
    visible: true,
    links: [
      {
        platform: "Chrome",
        action: "Add to Chrome",
        url: "https://chromewebstore.google.com/detail/equilzer-%E2%80%94-private-audio/gicbonipopekbhmcblkphkakdddcipfd"
      }
    ]
  },
  {
    id: "focus-lane",
    name: "Focus Lane",
    icon: "icons/focus-lane.png",
    description: "Block distracting sites with one private focus switch and your own rules.",
    firstStep: "Click the Focus Lane toolbar icon to turn protection on. Right-click it for settings.",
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
    name: "Right Click Share",
    icon: "icons/right-click-share.png",
    description: "Send pages, links, text, and actual media files through Chrome's share sheet.",
    firstStep: "Right-click a page, link, selection, image, audio, or video, then choose Share.",
    visible: true,
    links: [
      {
        platform: "Chrome",
        action: "Add to Chrome",
        url: "https://chromewebstore.google.com/detail/right-click-share/hbmhdadlnipjfaihpdfjpknbmdfnjhnd"
      }
    ]
  },
  {
    id: "quietsense",
    shortName: "QuietSense",
    name: "QuietSense: Apartment dB Meter",
    icon: "icons/quietsense.png",
    description: "Try a free 60-second apartment sound check on your iPhone, read your report, then choose whether Pro fits your home.",
    firstStep: "Open QuietSense, choose your space and activity, and try your free 60-second check.",
    details: "Free checks need no subscription or payment, and the latest report can be saved as CSV. QuietSense processes sound levels on device without saving raw audio or transcribing speech. Nearby-room values are modeled estimates, not measurements of another room. It is not a certified, legal, or safety sound meter. Pro adds unlimited checks and in-app warnings.",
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
