# Wolfpak controls reference (v1.12, beta)

Wolfpak plays every note as a whole wolf family: two **parents** (the main oscillators), **pups** an octave up,
**elders** an octave down, and up to four extra **pack** howlers, all shaped by a **howl** (a vowel-like formant).

## Everywhere

| Action | What it does |
|---|---|
| Drag a knob up/down | Changes the value (hold **Shift** for fine moves) |
| Mouse wheel over a knob | Steps the value |
| Double-click a knob | Back to its default |
| ◀ / ▶ by the preset name | Previous / next factory preset |
| Click the preset name | Preset menu: Favorites, categories, USER, Search, Save, star (see *Presets*) |
| Right-click a knob | Type an exact value (e.g. `2.4k`), reset it, or **MIDI learn** it (then move a control on your keyboard) |
| Rest the mouse on a control | A one-line tip on what it does |
| Ctrl+Z / Ctrl+Y (or ↶ ↷) | Undo / redo |
| **A** / **B** | Flip between two versions of your sound |
| Click the **WOLFPAK** name | Window size (75% to 200%), update check, License |
| **UPDATE x.y.z** button | Appears when a newer version is out; opens crttek.com |

## HOME

| Control | What it does |
|---|---|
| Picture, left/right (X) | **Howl**: how open the wolves' mouths are (the vowel sound) |
| Picture, up/down (Y) | **Moon**: near and dry to distant and haunting (more Valley, echo, lament, darker) |
| Cutoff | Brightness: the low-pass filter frequency (40 Hz to 18 kHz) |
| Valley | Reverb amount |
| Discord | Pulls the whole pack out of tune (see the DISCORD page) |
| Volume | Output level (-40 to +6 dB) |

**The four macros** are Howl, Moon, Discord and Cutoff: one gesture each that changes several things at once
(Moon, for example, raises Valley, Echo, Chorus and Lament and darkens the filter).

## DISCORD

| Control | What it does |
|---|---|
| Discord | How far the pack tears apart: wider detune, extra howlers join, slow drift, a harder howl (0 to 100%) |
| Motion | **Static** holds it; **Tear** starts each chord in tune and tears it apart (any new note snaps the whole pack back in tune); **Reunite** starts torn and converges |
| Motion Time | How long a Tear or Reunite takes (50 ms to 20 s) |
| Motion Sync | Times the motion to your song's tempo instead |
| Motion Div | The note length used when synced (1/64 to 2 bars) |
| Disharmony | The pack's fixed, uneven spread (0 to 50 cents) |
| Bond | Detune between the two parents (0 to 50 cents) |
| Chord Pull | As the pack tears, each wolf leans to the detune that grates hardest against the other notes you hold; resolves in tune at Discord 0 |

## FAMILY

| Control | What it does |
|---|---|
| Parents | Level of the two main oscillators |
| Bond | Detune between the parents |
| Parent Wave | Sine, Triangle, Saw or Square |
| Territory | Stereo width of the pack |
| Pups | Level of the octave-up pups |
| Play | How much the pups' pitch wanders |
| Pup Decay | How quickly the pups settle (short = a chirp at the start) |
| Disperse | Pups leave while you hold the note (0 = they stay) |
| Elders | Level of the sub octave |
| Takedown | How long the elders wait before they arrive |
| Pack Size | Extra howlers, 0 to 4 |
| Disharmony | Uneven spread of the pack |
| Mode | Poly, Mono (retriggers) or Legato (glides without retriggering) |
| Glide | Slide time between notes (never longer than your playing allows) |
| Bend Range | Pitch-bend range, 0 to 24 semitones |
| Urgency | How much velocity affects level and howl |

## HOWL

| Control | What it does |
|---|---|
| Howl | Amount of the howl formant |
| Howl Time | How long the head takes to tilt back (the howl opening and the scoop) |
| Scoop | Pitch rise into each note, in semitones; always lands exactly in tune |
| Muzzle | The howl's vowel colour (formant frequency) |
| Lament | Vibrato that grows the longer a note is held |
| Lament Rate | Vibrato speed |
| Grief | Pitch droop on release of held notes |
| Voiceprint | Gives every note its own throat and character |
| Cutoff, Resonance | The low-pass filter and its peak |
| Env Amount | How far the filter envelope opens (or closes, below 0) |
| Filt Decay | Filter envelope decay time |
| Attack, Decay, Sustain, Release | The volume envelope |

## SPACE

| Control | What it does |
|---|---|
| Moon | The distance macro (also on HOME) |
| Valley | Reverb amount |
| Valley Size | Reverb decay time (0.3 to 12 s) |
| Chorus | Chorus amount |
| Echo | Ping-pong delay amount |
| Echo Time | Delay time as a note length, synced to tempo |
| Echo Fbk | Number of repeats (feedback) |
| Territory | Stereo width |

## MOTION

| Control | What it does |
|---|---|
| LFO Shape | Sine, Triangle, Saw, Square or S&H (random steps) |
| LFO Sync | Off: free rate. On: synced to tempo |
| LFO Rate / LFO Div | Speed in Hz, or as a note length when synced |
| LFO>Pitch | Vibrato depth from the LFO (semitones) |
| LFO>Filter | Filter sweep from the LFO (can go negative) |
| LFO>Howl | Howl and mouth movement from the LFO ("wow-wow") |
| Breath | Air and breath noise through the howl |
| Vel>Bright | Harder playing sounds brighter |
| Tune | Fine tuning (±100 cents) |
| Octave | ±2 octaves |
| Howl Sync | Locks the scoop to a note length (Off, 1/32, 1/16, 1/8, 1/4) |

## MOD

| Control | What it does |
|---|---|
| LFO 2 Shape / LFO 2 Rate | A second, independent LFO |
| MPE | For MPE controllers: each note has its own bend, pressure and slide (pressure = more howl, slide up = brighter) |
| MPE Bend | Pitch-bend range of each MPE note (default 48 semitones) |
| Mod 1-3 Src | What moves it: LFO 1, LFO 2, velocity, mod wheel, pressure, slide, filter envelope, random per note, key |
| Mod 1-3 Via | Scales the source by a second one (e.g. LFO via mod wheel); Off = no scaling |
| Mod 1-3 Dest | What it moves: pitch, cutoff, resonance, howl, muzzle, Discord, volume, breath, lament |
| Mod 1-3 Amt | How much, and which way (-100% to +100%) |

## Presets

Click the preset name:
- **★ FAVORITES**: the sounds you starred.
- **PAD, LEAD, BASS, KEYS, ATMOS, FX, INIT**: the 83 factory sounds by category.
- **USER**: your saved sounds, plus *Open presets folder*.
- **Search...**: type part of a name or a category (for example *bass*, *moon*, *discord*).
- **Save current sound...**: name it, and it is saved in `Documents\CRTTek\Wolfpak\Presets` (`.wolfpreset`
  files; the app and the plugin share them, and you can copy them to another PC).
- **★ Add to favorites / ☆ Remove**: stars the current sound.

On the MPC, use the MPC's own program save; the factory presets are the same.

## MIDI

| MIDI | Controls |
|---|---|
| Mod wheel (CC1) | More howl, and opens the mouth |
| CC3 | Selects a factory preset (0 to 127 spread across the list); use this on the MPC, which uses Program Change to switch tracks |
| CC11 | Expression (volume) |
| CC12 | Moon |
| CC64 | Sustain pedal |
| CC71 | Resonance offset |
| CC74 | Cutoff offset (64 = none, ±3 octaves) |
| CC91 | Valley |
| CC93 | Chorus |
| CC94 | Echo |
| Pitch bend | Follows Bend Range |
| Channel aftertouch | Deeper Lament (vibrato) |
| Poly aftertouch | That one note howls harder |
| Program Change | Selects a factory preset (desktop) |

## Standalone app

| Key or menu | What it does |
|---|---|
| A W S E D F T G Y H U J K O L P | Play C to D# (white and black keys); click the screen first |
| Z / X | Octave down / up |
| Audio menu | Choose the output device |
| MIDI menu | All MIDI inputs, or one keyboard |
| Help > All notes off | Stops stuck notes |
| Help > Check for updates | Automatic check on/off, or check now |
| View > Window size | 75% to 200% |
| Help > License | Opens the license at crttek.com |
