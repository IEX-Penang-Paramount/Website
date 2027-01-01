import { SOURCES } from "../sources.js";

const fishingAreaPast = {
  id: "fishing-area-past",
  type: "area",
  period: "past",
  name: "Fishing area in the past",
  lat: 5.4405284,
  lng: 100.3289476,
  shortDescription:
    "Fishermen once worked close to shore here. One recalls casting a net by " +
    "the beach and pulling in crabs so large that three made a kilogram. The " +
    "water has since become much shallower. Fishermen trace this to the 2004 " +
    "tsunami, which they say left mud over the sandy seabed, and to " +
    "reclamation, which they say slowed the currents. They now fish further " +
    "out.",
  sources: [SOURCES.tsunamiMalaysia, SOURCES.gurneySiltation],
  coordinates: [
    [5.4527113, 100.3169076],
    [5.4409627, 100.3165965],
    [5.4310939, 100.3224651],
    [5.4241942, 100.3378718],
    [5.4307094, 100.3390519],
    [5.451451, 100.3392238],
  ],
};

export default fishingAreaPast;
