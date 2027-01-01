import { SOURCES } from "../sources.js";

const reclaimedAreaGurneyPark = {
  id: "reclaimed-area-gurney-park",
  type: "area",
  period: "present",
  name: "Gurney Bay",
  lat: 5.4376672,
  lng: 100.3144224,
  shortDescription:
    "Gurney Drive lost its beach to erosion, and mud later built up along " +
    "the shore. The cause of the mud is debated: a state study is reported " +
    "to have pointed to reclamation at Tanjung Tokong, while a consultant " +
    "for the developer pointed to the 2004 tsunami. In 2016 the developer of " +
    "Seri Tanjung Pinang began reclaiming land here under an agreement with " +
    "the state, which turned part of it into a public park. The first phase " +
    "opened in February 2024.",
  sources: [
    SOURCES.gurneyDrive,
    SOURCES.gurneySiltation,
    SOURCES.gurneyBay,
    SOURCES.gurneyBayOpening,
  ],
  coordinates: [
    [5.4405039, 100.3087395],
    [5.4297805, 100.3209274],
    [5.4309341, 100.3214853],
    [5.4367443, 100.3153484],
    [5.443409, 100.3144043],
  ],
};

export default reclaimedAreaGurneyPark;
