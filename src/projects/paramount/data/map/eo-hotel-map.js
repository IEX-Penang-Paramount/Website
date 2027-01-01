import { SOURCES } from "../sources.js";

const eoHotel = {
  id: "eo-hotel",
  type: "pin",
  period: "present",
  name: "E&O Hotel",
  lat: 5.423257,
  lng: 100.3359085,
  shortDescription:
    "The Sarkies brothers founded this hotel in the 1880s. Its present " +
    "owner, Eastern & Oriental Berhad, reopened it in 2001 after " +
    "restoration. The same company, through a subsidiary, is developing Seri " +
    "Tanjung Pinang and Andaman Island. One Paramount fisherman prays for " +
    "safety at the temples near the hotel before going to sea.",
  sources: [SOURCES.eoHotel, SOURCES.eoSubsidiary],
};

export default eoHotel;
