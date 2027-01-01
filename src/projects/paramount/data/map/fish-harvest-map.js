import fishingAreaPast from "./fishing-area-past-map.js";
import fishingAreaPresent from "./fishing-area-present-map.js";
import fishingArea2 from "./fishing-area-2-map.js";
import fishCatchPoint1 from "./fish-catch-point-1-map.js";
import fishCatchPoint2 from "./fish-catch-point-2-map.js";

const fishHarvest = {
  id: "fish-harvest",
  type: "pin",
  period: "",
  name: "Fish harvest",
  lat: 5.44148,
  lng: 100.3410953,
  shortDescription:
    "Fishermen at Paramount describe a steady fall in their catch. One " +
    "remembers about 100 kg a day in the 1980s, 70 to 80 kg in the 1990s and " +
    "about 20 kg in the 2000s. Today he rarely brings in more than 10 kg. " +
    "They link the change to muddier water, slower currents, building along " +
    "the coast and the 2004 tsunami. These are personal estimates, not " +
    "official records.",
  // Areas first, largest to smallest: later areas are drawn on top, so
  // smaller overlapping areas stay clickable.
  children: [
    fishingAreaPast,
    fishingAreaPresent,
    fishingArea2,
    fishCatchPoint1,
    fishCatchPoint2,
  ],
};

export default fishHarvest;
