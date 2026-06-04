// Bundled emergency-contact dataset, keyed by ISO-3166 alpha-2 country code.
// Public, static information. Numbers verified against national emergency
// service references. For countries not listed, we fall back to 112 (which is
// reachable in much of the world, including all EU states) with a clear note.

import type { EmergencyInfo } from "../types";

const DATA: Record<string, EmergencyInfo> = {
  US: { countryCode: "US", general: "911", police: "911", ambulance: "911", fire: "911" },
  CA: { countryCode: "CA", general: "911", police: "911", ambulance: "911", fire: "911" },
  GB: { countryCode: "GB", general: "999", police: "999", ambulance: "999", fire: "999", note: "112 also works." },
  IE: { countryCode: "IE", general: "112", police: "112", ambulance: "112", fire: "112", note: "999 also works." },
  JP: { countryCode: "JP", police: "110", ambulance: "119", fire: "119" },
  CN: { countryCode: "CN", police: "110", ambulance: "120", fire: "119" },
  KR: { countryCode: "KR", police: "112", ambulance: "119", fire: "119" },
  IN: { countryCode: "IN", general: "112", police: "100", ambulance: "108", fire: "101" },
  AU: { countryCode: "AU", general: "000", police: "000", ambulance: "000", fire: "000", note: "112 works from mobiles." },
  NZ: { countryCode: "NZ", general: "111", police: "111", ambulance: "111", fire: "111" },
  FR: { countryCode: "FR", general: "112", police: "17", ambulance: "15", fire: "18" },
  DE: { countryCode: "DE", general: "112", police: "110", ambulance: "112", fire: "112" },
  IT: { countryCode: "IT", general: "112", police: "113", ambulance: "118", fire: "115" },
  ES: { countryCode: "ES", general: "112", police: "091", ambulance: "061", fire: "080" },
  PT: { countryCode: "PT", general: "112", police: "112", ambulance: "112", fire: "112" },
  NL: { countryCode: "NL", general: "112", police: "112", ambulance: "112", fire: "112" },
  BE: { countryCode: "BE", general: "112", police: "101", ambulance: "112", fire: "112" },
  CH: { countryCode: "CH", general: "112", police: "117", ambulance: "144", fire: "118" },
  AT: { countryCode: "AT", general: "112", police: "133", ambulance: "144", fire: "122" },
  GR: { countryCode: "GR", general: "112", police: "100", ambulance: "166", fire: "199" },
  SE: { countryCode: "SE", general: "112", police: "112", ambulance: "112", fire: "112" },
  NO: { countryCode: "NO", police: "112", ambulance: "113", fire: "110" },
  DK: { countryCode: "DK", general: "112", police: "112", ambulance: "112", fire: "112" },
  FI: { countryCode: "FI", general: "112", police: "112", ambulance: "112", fire: "112" },
  PL: { countryCode: "PL", general: "112", police: "997", ambulance: "999", fire: "998" },
  CZ: { countryCode: "CZ", general: "112", police: "158", ambulance: "155", fire: "150" },
  TR: { countryCode: "TR", general: "112", police: "112", ambulance: "112", fire: "112" },
  AE: { countryCode: "AE", police: "999", ambulance: "998", fire: "997" },
  SA: { countryCode: "SA", general: "911", police: "999", ambulance: "997", fire: "998" },
  TH: { countryCode: "TH", general: "191", police: "191", ambulance: "1669", fire: "199", note: "Tourist Police: 1155." },
  SG: { countryCode: "SG", police: "999", ambulance: "995", fire: "995" },
  MY: { countryCode: "MY", general: "999", police: "999", ambulance: "999", fire: "994" },
  ID: { countryCode: "ID", general: "112", police: "110", ambulance: "118", fire: "113" },
  VN: { countryCode: "VN", police: "113", ambulance: "115", fire: "114" },
  PH: { countryCode: "PH", general: "911", police: "911", ambulance: "911", fire: "911" },
  ZA: { countryCode: "ZA", general: "112", police: "10111", ambulance: "10177", fire: "10177", note: "112 from mobiles." },
  EG: { countryCode: "EG", police: "122", ambulance: "123", fire: "180" },
  MX: { countryCode: "MX", general: "911", police: "911", ambulance: "911", fire: "911" },
  BR: { countryCode: "BR", police: "190", ambulance: "192", fire: "193" },
  AR: { countryCode: "AR", general: "911", police: "911", ambulance: "107", fire: "100" },
  CL: { countryCode: "CL", police: "133", ambulance: "131", fire: "132" },
};

/**
 * Look up emergency info for a country code. Always returns something usable:
 * known countries get their real numbers; others get a 112 fallback + note.
 */
export function getEmergencyInfo(countryCode: string): EmergencyInfo {
  const code = countryCode.toUpperCase();
  return (
    DATA[code] ?? {
      countryCode: code,
      general: "112",
      note: "112 is the international emergency number reachable in many countries. Confirm local numbers on arrival.",
    }
  );
}
