import DynamicAudio from "./Incidents/Audio";

import { name, version } from "../package.json";

export default {
  npm_name: name, // don't touch this
  version: version, // don't touch this
  incidents: [
    {
      exportable: DynamicAudio,
      name: "DynamicAudio",
    },
  ],
};
