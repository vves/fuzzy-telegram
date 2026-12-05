# TakeLight content history

## Lilac redesign

The previous landing page, policy, and setup guides are in commit `cc4276e`. To recover the previous landing page, run `git show cc4276e:takelight/index.html`.

| Previous content | Where it went |
| --- | --- |
| “Automatic recording light for Mac,” “Skip the manual ‘On Air’ sign,” “Turn any Philips Hue bulb into an automatic recording indicator,” and the “Stay in the take” paragraph | Replaced by the TakeLight product title, “An automatic recording light for your studio,” and the Philips Hue and DAW introduction. The FAQ retains the compatible bulb and Hue Bridge qualifications. |
| “Your session, at a glance” and its static blue, red, and disarmed list | Replaced by the interactive demo and the recording-state descriptions below it. The page now identifies blue and red as defaults and explains that all signal colors are configurable. |
| “Set it up once. Let the lights do the talking” and the three setup cards | Combined into “Connect TakeLight to your session,” which retains bridge pairing, selecting lights, and following the DAW guide. Arm, record, stop, and disarm are demonstrated above. |
| “Make ‘give me one take’ visible” and its example of family, housemates, and collaborators | The standalone example was removed. The download section now mentions a single Hue lamp in a home studio and multiple fixtures for a professional session. |
| “Use the lights you already own” | The menu bar and local MIDI-to-Hue workflow moved to the setup section. The single-light and multiple-light use cases moved to the download section. |
| “Start with a verified DAW setup” and the Logic Pro and LUNA cards | Replaced by a setup list that includes the Fender Studio Pro reference and its pending hardware verification. The setup guides retain routing, version, and compatibility details. |
| “Your next take deserves a clear signal” | Replaced by “Try TakeLight in your next session.” The App Store and setup-contact links remain. |
| Old homepage search description and “Skip the manual ‘On Air’ sign. Meet TakeLight.” social title | Updated to reflect the new wording and configurable signal colors. The page title, canonical URL, and software structured data remain. |
| “FAQ” in the homepage header | Moved to the homepage footer. The `#faq` anchor still works. |
| The guides’ header badges and the privacy page’s “TakeLight Privacy Policy” header badge | Replaced by the shared TakeLight navigation. The guide titles and the privacy policy body, summary, and date remain. |
| The design preview dropdown with Lavender, Iris, Glacier, and Copper | Retired after choosing Lilac (the Iris preview). The preview URL now redirects to the landing page. |

The seven homepage FAQ questions, the hardware links and Amazon disclosure, and the Impact verification text remain. Two FAQ answers were adjusted to distinguish configurable colors from the demo defaults.

The TakeLight palette, typography, responsive layouts, and demo styles live in `takelight/styles.css`. Edit the `:root` theme variables to update the palette across the site.

## Next marketing task

- [ ] Film a short TakeLight demo in the studio. Show Record in Logic Pro turning a real Hue light outside the room red. Capture a TakeLight menu-bar screenshot alongside the clip for the landing page. The interactive demo is already in place.
