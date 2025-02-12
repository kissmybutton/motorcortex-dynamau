import { HTMLClip, loadPlugin } from "@donkeyclip/motorcortex";
import Player from "@donkeyclip/motorcortex-player";
// import MyPluginDefinition from "../dist/bundle.esm.js";
import DynamicAudio from "@kissmybutton/motorcortex-dynam-au";
const MyPlugin = loadPlugin(DynamicAudio);

const clip = new HTMLClip({
  html: `<div class="container">
        <div id="effect"></div>
        <div id="htmlclip"></div>
        <div id="combo"></div>
        <div id="myclip"></div>
    </div>`,
  css: `
        .container{
            width: 600px,
            height: 400px
        }
        .container>div{
            width: 50%;
            height: 50%;
        }
    `,
  host: document.getElementById("clip"),
  containerParams: {
    width: "600px",
    height: "400px",
  },
});

const audio = new MyPlugin.DynamicAudio({
  src: "https://kissmybutton.github.io/vaia-assets/portfolio-mock/bt.mp3",
  startFrom: 10,
  duration: 20000,
});

clip.addIncident(audio, 0);
new Player({ clip });
