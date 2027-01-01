import { SOURCES } from "../sources.js";

const fishingAreaPresent = {
  id: "fishing-area-present",
  type: "area",
  period: "present",
  name: "Fishing area now",
  lat: 5.4354629,
  lng: 100.3510723,
  shortDescription:
    "Fishermen now set their nets further from shore, towards the shipping " +
    "lane. They keep to waters they have known for 30 to 40 years, because " +
    "on an unfamiliar seabed a net can snag and be lost. Paramount's " +
    "fishermen work in Zone A, within five nautical miles of the coast.",
  sources: [SOURCES.boatConvoy, SOURCES.nelayanSociety],
  coordinates: [
    [5.4609803, 100.3416727],
    [5.4196683, 100.3496549],
    [5.3952301, 100.3545042],
    [5.4331894, 100.3581737],
    [5.4618347, 100.3502557],
  ],
};

export default fishingAreaPresent;
