// Curated, city-specific content for the Places / Pack / Avoid / Tips tabs.
// In v1 (keyless) we ship hand-written data for a few demo cities. Any other
// city returns `null`, and the UI shows an "add an API key" placeholder. When
// an Anthropic key is added later, this lookup is swapped for a Claude call
// with the same shape (CityContent), so no UI changes are needed.

import type { CityContent } from "../types";

function key(name: string, countryCode: string): string {
  return `${name.toLowerCase()}|${countryCode.toUpperCase()}`;
}

const CONTENT: Record<string, CityContent> = {
  [key("Tokyo", "JP")]: {
    places: [
      "Senso-ji Temple & Nakamise shopping street (Asakusa)",
      "Shibuya Crossing & Hachiko statue",
      "Meiji Shrine and Yoyogi Park",
      "teamLab Planets digital art museum",
      "Tsukiji Outer Market for street food",
      "Shinjuku Gyoen National Garden",
    ],
    pack: [
      "Comfortable walking shoes (you'll walk a lot)",
      "A compact umbrella (sudden showers)",
      "Portable Wi-Fi or eSIM",
      "A coin purse (Japan is cash-friendly)",
      "Breathable layers for humidity",
      "Power adapter (Type A, 100V)",
    ],
    avoid: [
      "Avoid talking loudly or taking phone calls on trains",
      "Kabukicho at night can have aggressive touts — skip the street promoters",
      "Don't eat while walking; it's considered impolite",
      "Rush-hour trains (7:30–9:00am) are extremely crowded",
    ],
    tips: [
      "Get a Suica/PASMO IC card for trains, buses & convenience stores",
      "Tipping is not expected and can cause confusion",
      "Carry cash — many small shops don't take cards",
      "Convenience stores (konbini) are excellent for cheap meals & ATMs",
      "Bow slightly when greeting; it's appreciated",
    ],
  },
  [key("Paris", "FR")]: {
    places: [
      "Eiffel Tower (book timed tickets ahead)",
      "Louvre Museum — enter via the Carrousel for shorter lines",
      "Notre-Dame & Île de la Cité",
      "Montmartre & Sacré-Cœur",
      "Musée d'Orsay (Impressionist masterpieces)",
      "A stroll along the Seine and Le Marais",
    ],
    pack: [
      "Stylish but comfortable shoes (cobblestones)",
      "A light rain jacket",
      "A reusable water bottle (free public fountains)",
      "Power adapter (Type E, 230V)",
      "A crossbody bag with a zip (pickpocket safe)",
    ],
    avoid: [
      "Watch for pickpockets around the Eiffel Tower, metro & Sacré-Cœur",
      "Decline the 'friendship bracelet' and 'gold ring' scams near landmarks",
      "Avoid unofficial taxis — use marked taxis or apps",
      "Some areas near Gare du Nord feel rough late at night",
    ],
    tips: [
      "Always greet with 'Bonjour' before asking anything — it matters",
      "Buy a carnet of metro tickets or a Navigo pass",
      "Many shops close on Sundays",
      "Service is included in restaurant bills; round up if happy",
      "Museums are often free on the first Sunday of the month",
    ],
  },
  [key("New York", "US")]: {
    places: [
      "Central Park",
      "The Metropolitan Museum of Art",
      "Statue of Liberty & Ellis Island (ferry from Battery Park)",
      "Top of the Rock or Empire State Building at sunset",
      "The High Line & Chelsea Market",
      "Brooklyn Bridge walk into DUMBO",
    ],
    pack: [
      "Very comfortable walking shoes",
      "Layers — buildings are heavily air-conditioned",
      "A reusable water bottle",
      "A portable phone charger",
      "Type A power adapter (120V)",
    ],
    avoid: [
      "Avoid empty subway cars — choose busier ones",
      "Times Square costumed characters expect tips for photos",
      "Don't hail unmarked 'taxis' — use yellow cabs or apps",
      "Stay aware in quiet stations late at night",
    ],
    tips: [
      "Get a tax fare via the MTA OMNY tap-to-pay on subways & buses",
      "Tipping ~18–20% is expected at restaurants",
      "Sales tax is added at checkout, not on the sticker price",
      "Walk on the right; locals move fast on sidewalks",
      "Free Staten Island Ferry has great Statue of Liberty views",
    ],
  },
  [key("London", "GB")]: {
    places: [
      "The British Museum (free entry)",
      "Tower of London & Tower Bridge",
      "Westminster, Big Ben & the London Eye",
      "Borough Market for food",
      "Camden Market & Regent's Canal",
      "A West End theatre show",
    ],
    pack: [
      "A waterproof jacket (rain any season)",
      "Comfortable walking shoes",
      "An umbrella",
      "Type G power adapter (230V)",
      "A contactless payment card",
    ],
    avoid: [
      "Stand on the right of escalators; walk on the left",
      "Mind pickpockets in Oxford Street & Camden crowds",
      "Avoid unlicensed minicabs that tout on the street",
      "Don't expect to drive — congestion charges & no parking",
    ],
    tips: [
      "Tap a contactless card on the Tube — daily fares auto-cap",
      "Many museums are free",
      "Look right first when crossing (traffic drives on the left)",
      "Tipping ~10–12.5% if service isn't already added",
      "Pubs usually serve food until early evening only",
    ],
  },
  [key("Rome", "IT")]: {
    places: [
      "Colosseum & Roman Forum (combo ticket)",
      "Vatican Museums & Sistine Chapel (book ahead)",
      "The Pantheon",
      "Trevi Fountain (early morning to avoid crowds)",
      "Trastevere for dinner & nightlife",
      "Villa Borghese gardens",
    ],
    pack: [
      "Comfortable shoes for cobblestones",
      "Modest clothing to enter churches (cover shoulders & knees)",
      "A refillable bottle (free 'nasoni' fountains everywhere)",
      "Type F/L power adapter (230V)",
      "A zipped crossbody bag",
    ],
    avoid: [
      "Pickpockets on buses 64 & 40 and around Termini station",
      "Skip restaurants with photo menus right next to major sights",
      "Avoid buying from street vendors blocking landmarks",
      "Don't sit on the Spanish Steps — it's fined",
    ],
    tips: [
      "Coffee is cheaper standing at the bar than seated",
      "A 'coperto' (cover charge) is normal on restaurant bills",
      "Validate bus/metro tickets or risk a fine",
      "Carry some cash for small trattorias",
      "Dinner starts late — 8pm onwards",
    ],
  },
  [key("Barcelona", "ES")]: {
    places: [
      "La Sagrada Família (book timed tickets ahead)",
      "Park Güell — Gaudí's mosaic park",
      "The Gothic Quarter (Barri Gòtic)",
      "La Rambla & La Boqueria market",
      "Casa Batlló and Casa Milà (La Pedrera)",
      "Barceloneta Beach",
    ],
    pack: [
      "Comfortable walking shoes for cobblestones",
      "A crossbody bag with a zip (pickpocket safe)",
      "Sunscreen & sunglasses",
      "A light layer for sea breezes",
      "Type F/C power adapter (230V)",
      "Modest cover-up for church visits",
    ],
    avoid: [
      "Pickpockets on La Rambla, the metro & around Sagrada Família",
      "Don't leave phones or bags on café tables",
      "Avoid unlicensed street-stall food and 'free' tasting scams",
      "El Raval back streets can feel sketchy late at night",
    ],
    tips: [
      "Lunch is late (2pm) and dinner later (9pm+)",
      "Get a T-casual or Hola Barcelona transit card",
      "Many shops shut for siesta in the afternoon",
      "Catalan and Spanish are both spoken; a 'Hola/Bon dia' helps",
      "Tipping is modest — round up or ~5%",
    ],
  },
  [key("Dubai", "AE")]: {
    places: [
      "Burj Khalifa — At the Top observation deck",
      "The Dubai Mall & Dubai Fountain show",
      "Old Dubai: Al Fahidi district & the souks (gold, spice)",
      "Abra ride across Dubai Creek",
      "Palm Jumeirah & Atlantis",
      "Desert safari at the dunes",
    ],
    pack: [
      "Lightweight, breathable clothing",
      "Modest attire for malls & mosques (shoulders/knees covered)",
      "Strong sunscreen, sunglasses & a hat",
      "A light layer for fierce indoor air-conditioning",
      "Type G power adapter (230V)",
      "A refillable water bottle",
    ],
    avoid: [
      "Avoid public displays of affection — they're frowned upon/illegal",
      "Don't drink alcohol in public or be intoxicated outside licensed venues",
      "No photos of people (especially women) without permission",
      "Dress modestly in traditional and religious areas",
    ],
    tips: [
      "Fridays/Saturdays are the weekend; Friday mornings are quiet",
      "The Metro is cheap and clean — buy a Nol card",
      "Tipping ~10–15% is appreciated but not mandatory",
      "Respect Ramadan rules if visiting then (no eating in public daytime)",
      "Tap water is desalinated; many prefer bottled",
    ],
  },
  [key("Bangkok", "TH")]: {
    places: [
      "Grand Palace & Wat Phra Kaew",
      "Wat Pho (Reclining Buddha)",
      "Wat Arun at sunset",
      "Chatuchak Weekend Market",
      "A longtail boat ride through the khlongs",
      "Chinatown (Yaowarat) street food",
    ],
    pack: [
      "Light, breathable clothing (hot & humid)",
      "Modest dress for temples (cover shoulders & knees)",
      "Slip-on shoes (you'll remove them at temples)",
      "A compact umbrella / poncho (sudden downpours)",
      "Mosquito repellent",
      "Type A/C power adapter (230V)",
    ],
    avoid: [
      "Ignore touts saying a temple is 'closed' — it's a gem/tailor scam",
      "Agree on taxi meters or tuk-tuk fares before riding",
      "Never disrespect images of the King or the Buddha",
      "Avoid tap water — drink bottled/filtered",
    ],
    tips: [
      "Use the BTS Skytrain & MRT to beat traffic",
      "Carry small cash for street stalls and markets",
      "A 'wai' (palms together) is the polite greeting",
      "Dress respectfully; remove shoes entering temples and homes",
      "Tipping isn't expected but rounding up is kind",
    ],
  },
  [key("Sydney", "AU")]: {
    places: [
      "Sydney Opera House",
      "Sydney Harbour Bridge (climb or walk)",
      "Bondi Beach & the Bondi-to-Coogee coastal walk",
      "The Royal Botanic Garden & Mrs Macquarie's Chair",
      "Darling Harbour & The Rocks",
      "Taronga Zoo (ferry there for the views)",
    ],
    pack: [
      "Reef-safe sunscreen, sunglasses & a hat (strong UV)",
      "Swimwear & a beach towel",
      "Comfortable walking/hiking shoes",
      "A light rain jacket",
      "Type I power adapter (230V)",
      "A reusable water bottle",
    ],
    avoid: [
      "Swim between the red-and-yellow flags — rips are dangerous",
      "Don't underestimate the sun, even on cloudy days",
      "Avoid touching wildlife; some spiders/marine life are venomous",
      "Kings Cross late at night can get rowdy",
    ],
    tips: [
      "Tap any contactless card on buses, trains & ferries (Opal)",
      "Tipping is optional — service isn't tip-dependent",
      "Tap water is safe and good",
      "Seasons are reversed (Dec–Feb is summer)",
      "The ferry network is a cheap, scenic way to sightsee",
    ],
  },
  [key("Singapore", "SG")]: {
    places: [
      "Gardens by the Bay & the Supertree Grove",
      "Marina Bay Sands & the waterfront promenade",
      "Hawker centres (Maxwell, Lau Pa Sat) for food",
      "Sentosa Island",
      "Chinatown, Little India & Kampong Glam",
      "Singapore Botanic Gardens (UNESCO site)",
    ],
    pack: [
      "Light, breathable clothing (hot & humid year-round)",
      "A compact umbrella (frequent rain)",
      "A light layer for strong air-conditioning",
      "Comfortable walking shoes",
      "Type G power adapter (230V)",
      "A refillable water bottle (tap water is safe)",
    ],
    avoid: [
      "No eating/drinking on the MRT (fines apply)",
      "Don't litter, jaywalk, or chew gum — strictly enforced",
      "Avoid bringing chewing gum into the country",
      "Smoking is banned in most public areas",
    ],
    tips: [
      "Get an EZ-Link/contactless card for the excellent MRT",
      "Hawker centres are cheap, safe and delicious",
      "Tipping is not customary (often discouraged)",
      "English is widely spoken",
      "Tap water is safe to drink",
    ],
  },
};

/** Returns curated content for a city, or null if we don't have it yet. */
export function getCityContent(
  name: string,
  countryCode: string
): CityContent | null {
  return CONTENT[key(name, countryCode)] ?? null;
}
