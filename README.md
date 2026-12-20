# AI Produced Site

![AI Produced Site logo](.github/logo.svg)

AI Produced Site plays songs that an AI made with nothing but code, for anyone who wants to listen and to see how each track is built, and the songs are published on [masseater.dev](https://masseater.dev). This repository holds the site, the view that draws a song as a DAW with its transport, waveform, tracks and piano roll, and the engine that renders a song file into sound in the browser.

## Usage

Install [Vite+](https://viteplus.dev), which installs the packages and runs every task. The site is written in TypeScript with [Effect](https://effect.website) and [plover](https://github.com/masseater/plover) and runs on [Cloudflare Workers](https://developers.cloudflare.com/workers/), deployed with [Alchemy](https://alchemy.run). The songs are written in `.fumx`, the text music format of [`@r_masseater/fumx`](https://www.npmjs.com/package/@r_masseater/fumx), and every track of every song can be muted or soloed on its page.

```sh
vp install
vp run verify
```

A song is a text file of instruments, tracks and bars. This excerpt of one song plays a bass line and a drum pattern in one bar at 92 beats per minute:

```text
track bass  instrument bass role bass volume -9dB
track drums kit kit volume -11dB send plate 8%

bar meter 4/4 tempo 92bpm section verse {
  bass:  G2 1/4, G2 1/4, D3 1/4, G2 1/4
  drums: kick 1/4, snare 1/4, kick 1/4, snare 1/4
}
```

Each workspace has a README with its details.
