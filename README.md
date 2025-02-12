# MotorCortex DynamAu

## Purpose

Dynamic Audio Plugin for MotorCortex.

## Installation

```bash
npm install motorcortex-dynamau
```

## Usage

```javascript
import { loadPlugin } from "@donkeyclip/motorcortex";
import DynamauPlugin from "@kissmybutton/motorcortex-dynam-au;
const Dynamau = loadPlugin(DynamauPlugin);

const audio = new Dynamau.DynamicAudio({
  src: "link-to-your-mp3",
  startFrom: 0,
  duration: 10000,
});

clip.addIncident(audio, 0);
```
