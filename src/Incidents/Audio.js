// eslint-disable-next-line no-unused-vars
import { AudioClip, AudioPlayback } from "@donkeyclip/motorcortex";

/**
 * The purpose of extending the HTMLClip is to full, parametric
 * HTMLClips with both context and Incidents.
 *
 * HTMLClip allows you to set your html, css, fonts and audioSources
 * upfront by the corresponding getter methods. You can use the this.attrs
 * reference on these methods so you can generate dynamic content.
 * Overwrite ONLY the ones you are interested in, ignore the rest.
 * The buildTree method allows developers to define Incidents (of any plugin)
 * dynamically and position them on the Clip.
 */
export default class DynamicAudio extends AudioClip {
  get audioSources() {
    // You can load sounds here to use on your Clip. Check documentation for details
    return [
      {
        src: this.attrs.src,
        base64: false,
        id: "my-mp3",
      },
    ];
  }

  buildTree() {
    this.addIncident(
      new AudioPlayback({
        selector: "~#my-mp3",
        startFrom: this.attrs.startFrom || 0,
        duration: this.attrs.duration,
      }),
      0,
    );
    // create any kind of either MotorCortex or any other plugin's Incident
    // and place it in your Clip's timeline by the use of this.addIncident
    // method
  }
}
