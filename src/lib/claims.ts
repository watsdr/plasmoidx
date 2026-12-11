/** Honest claims-compare rows — inventor → meter → does not prove. */

export type ClaimRow = {
  id: string;
  inventor: string;
  meter: string;
  doesNotProve: string;
};

export const claimRows: ClaimRow[] = [
  {
    id: "fuel",
    inventor:
      "Large fuel-efficiency gains — often framed as 90% or more in inventor and marketing material (Thunderstorm decks, Perry narrative).",
    meter:
      "Embry-Riddle Aeronautical University master’s thesis (Master of Systems Engineering, 2026; the manufacturer supplied the road-test hardware): a 9.67% lower fuel-use rate on a small generator and about 8.7% better economy on a one-vehicle road test, under the conditions tested.",
    doesNotProve:
      "Does not prove inventor-scale fuel cuts, commercial fleet performance, or that 90% figures are realistic for everyday engines.",
  },
  {
    id: "emissions",
    inventor:
      "Near-zero carbon monoxide (CO) and hydrocarbons (HC); “carbon killer” framing and high O₂ in exhaust in some narrative pieces.",
    meter:
      "Same thesis, idle test: carbon monoxide (CO) down by about 34%. Carbon dioxide, oxygen and hydrocarbons did not change significantly.",
    doesNotProve:
      "Does not prove near-zero exhaust, full regulatory compliance claims, or that any pollutant other than CO fell.",
  },
  {
    id: "water",
    inventor:
      "Water (protium) as atomic fuel with closed recirculation; hydrocarbons mainly as kindling (heat + vacuum).",
    meter:
      "The meter speaks to fuel use and exhaust gases on a retrofit test path — not a full isotope or closed-loop verification.",
    doesNotProve:
      "Does not prove water-as-fuel at scale or a verified closed protium cycle. That framing stays study material until fuller dyno and isotope testing is done.",
  },
  {
    id: "hardware",
    inventor:
      "Three-beat hardware (ionizer → bubbler → resonator with nested contra-rotating (CTR) spheres) as the path to the claimed energy harvest.",
    meter:
      "Measured effect appeared with Thunderstorm Generator retrofit hardware in the Embry-Riddle thesis test — enough to take the effect seriously as measured.",
    doesNotProve:
      "Does not prove every ratio or MSAART lock is required for the meter result, or that the model is mainstream consensus physics.",
  },
];
