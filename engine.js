(function (root) {
"use strict";
const KB_STATUS = "Entries follow implementation plan v2 (last_verified 2026-11-01). Re-verify against official gazettes before production.";
const DISCLAIMER = "This is legal information, not a substitute for a lawyer. If cloud services are enabled, audio or text may be processed by third-party servers.";
const H = {
  "112": { name: "Emergency (Police/Fire/Ambulance)", number: "112" },
  "181": { name: "Women Helpline", number: "181" },
  "1930": { name: "Cybercrime", number: "1930" },
  "1800-180-5522": { name: "Anti-Ragging Helpline", number: "18001805522" },
  "15100": { name: "NALSA Free Legal Aid", number: "15100" }
};
const hl = (ids) => ids.map((i) => H[i]);
const g = (...s) => s.map((x) => new RegExp(x, "i"));
const POLICE = "police|traffic|challan|constable|officer|पुलिस|चालान|போலீஸ்|పోలీస్|ಪೊಲೀಸ್";
const MONEY = "fine|cash|bribe|₹|rs\\.?\\s?\\d|rupee|paisa|paise|pais|rishwat|lanjam|पैसे|रिश्वत|जुर्माना|அபராதம்|லஞ்சம்|జరిమానా|ದಂಡ";

const E = [
 { id: "helmet", type: "user", title: "Riding without a helmet",
   g: g("helmet|हेलमेट|ஹெல்மெட்|హెల్మెట్|ಹೆಲ್ಮೆಟ್", POLICE, MONEY),
   adm: /(bina|without|no|illa|illai|lekunda|बिना)\s+(a\s+)?(helmet|हेलमेट)|helmet\s+(nahi|nahin|illa|illai|pannala|नहीं)/i,
   laws: [{ law: "Motor Vehicles Act 1988 (amended 2019)", sec: "Sec 194D", pen: "₹1,000 fine and/or 3-month licence disqualification" }], max: 1000,
   say: "Riding without a helmet is an offence under Section 194D of the Motor Vehicles Act, with a ₹1,000 fine.",
   steps: ["Accept the official e-challan for the ₹1,000 fine politely and ask for a receipt."] },
 { id: "traffic_rule", type: "user", title: "Signal jumping / no-entry / traffic rule violation",
   g: g("signal|red light|yellow light|no.entry|wrong side|jump|सिग्नल|சிக்னல்|సిగ్నల్|ಸಿಗ್ನಲ್", POLICE, MONEY),
   adm: /(signal|red light)\s*(jump|tod|cross|pannen|pannala)|jump(ed)?\s+(the\s+)?(signal|red)|yellow light.*(cross|pannen)|no.entry/i,
   laws: [{ law: "Motor Vehicles Act 1988 (amended 2019)", sec: "Sec 177 (general)", pen: "₹500 first offence, ₹1,500 repeat" }], max: 500,
   note: "Fine may vary by state. Check the official e-challan portal for your state.",
   say: "A traffic rule violation falls under Section 177 of the Motor Vehicles Act, with a ₹500 fine for a first offence. Fines can differ by state.",
   steps: ["Pay only the official e-challan amount and ask for a receipt."] },
 { id: "drunk", type: "user", title: "Drunk driving",
   g: g("drink|drunk|drank|sharab|daaru|peeke|piya|beer|alcohol|breath|शराब", "drive|ride|bike|car|gaadi|गाड़ी", POLICE),
   adm: /(drink|drank|drunk|sharab|daaru|peeke|piya|beer)/i,
   laws: [{ law: "Motor Vehicles Act 1988 (amended 2019)", sec: "Sec 185", pen: "₹10,000 fine and/or 6 months imprisonment (first offence)" }], max: 10000,
   say: "Drunk driving is a serious offence under Section 185 of the Motor Vehicles Act, with up to ₹10,000 fine or six months in jail.",
   steps: ["Do not drive. Cooperate with the breath test and call a lawyer or free legal aid on 15100."] },
 { id: "extortion", type: "other", title: "Cash demand / phone seizure by police", to: "The Superintendent of Police (copy to the Station House Officer)", req: "registration of an FIR and an inquiry against the officer concerned, and preservation of CCTV or body-camera footage", hl: ["112", "15100"],
   g: g("cash|bribe|paisa|paise|rishwat|lanjam|maang|demand|₹|रिश्वत|லஞ்சம்", "phone|chheen|snatch|seize|key|eduth|फोन|போன்", POLICE),
   laws: [{ law: "Bharatiya Nyaya Sanhita 2023", sec: "Sec 308 (Extortion)", pen: "Up to 3 years and/or fine; higher where there is fear of hurt (verify sub-section)" },
          { law: "Prevention of Corruption Act 1988", sec: "Sec 7 (Prevention of Corruption Act)", pen: "Public servant taking an undue advantage: 3 to 7 years and fine" },
          { law: "Constitution of India", sec: "Art. 21", pen: "Right to dignity; writ remedy under Art. 32/226" }],
   say: "An officer cannot demand cash without an official e-challan or take your phone. That affects your right to dignity under Article 21.",
   steps: ["Ask for an official e-challan or receipt. Do not hand over cash.",
           "Before handing over your phone, say: I am sending this recording to a trusted contact now. Then use Share Evidence.",
           "Note the officer’s name, badge number and vehicle number, and complain to the Superintendent of Police."] },
 { id: "fir_refusal", type: "other", title: "Refusal to register or accept a complaint", to: "The Superintendent of Police", req: "a direction to register my complaint as an FIR under BNSS Sec 173(4), and a free copy of the FIR", hl: ["112", "15100"],
   g: g("fir|complaint|report|शिकायत|एफआईआर|புகார்", "refus|mana|nahi le|not accept|podala|ledu|illa|नहीं", "police|station|thana|warden|principal|थाना|ஸ்டேஷன்"),
   laws: [{ law: "Bharatiya Nagarik Suraksha Sanhita 2023", sec: "Sec 173 (incl. Zero FIR)", pen: "Station officer liable for disciplinary action; FIR can be lodged at any station" }],
   say: "Police must register a complaint about a cognizable offence. Under Section 173 of the BNSS you can file a Zero FIR at any police station.",
   steps: ["Insist on a Zero FIR under BNSS Sec 173 at any police station.",
           "If refused, send the complaint in writing or by post to the Superintendent of Police (Sec 173(4)).",
           "Ask for a free copy of the FIR and note the date and time."] },
 { id: "ragging", type: "other", title: "College ragging", to: "The Head of the Institution and the Anti-Ragging Committee (copy to the Station House Officer)", req: "action under the UGC Anti-Ragging Regulations 2009, and registration of an FIR where an offence is made out", hl: ["1800-180-5522", "112"],
   g: g("ragging|ragg|senior|junior|hostel", "college|hostel|warden|campus|university|room", "threat|force|abuse|humiliat|beat|hit|torture|mana"),
   laws: [{ law: "UGC Anti-Ragging Regulations 2009", sec: "Reg. 9", pen: "Suspension, expulsion, and FIR" },
          { law: "Bharatiya Nyaya Sanhita 2023", sec: "Sec 115 (voluntarily causing hurt)", pen: "Up to 1 year and/or fine" }],
   say: "Ragging is prohibited under the UGC Anti-Ragging Regulations 2009 and can lead to expulsion and an FIR.",
   steps: ["Call the Anti-Ragging Helpline 1800-180-5522; you can stay anonymous.",
           "Report in writing to the Anti-Ragging Committee and the Head of Institution.",
           "If the warden refuses, file an FIR; hurt is also covered by BNS Sec 115."] },
 { id: "posh", type: "other", title: "Sexual harassment at the workplace", to: "The Presiding Officer, Internal Committee (or the Local Committee if the workplace has none)", req: "an inquiry under Sec 11 of the POSH Act 2013 and interim relief under Sec 12", hl: ["181", "112"],
   g: g("harass|molest|touch|inappropriate|obscene|sexual|dirty message", "office|workplace|colleague|company|manager|boss", "complain|committee|icc|threat|touch|message"),
   laws: [{ law: "POSH Act 2013", sec: "Sec 4 (ICC), Sec 9 (complaint), Sec 13 (redressal)", pen: "Employer fine up to ₹50,000; licence may be cancelled for repeat default" },
          { law: "Bharatiya Nyaya Sanhita 2023", sec: "Sec 75 (sexual harassment)", pen: "Up to 3 years and/or fine" }],
   say: "Workplace sexual harassment is covered by the POSH Act 2013. Your employer must have an Internal Committee to hear your complaint.",
   steps: ["Write down dates, places and witnesses, and save messages.",
           "File a written complaint with the Internal Committee, ideally within 3 months.",
           "You can also call 181 or file a police complaint under BNS Sec 75."] },
 { id: "domestic_violence", type: "other", title: "Domestic violence", to: "The Protection Officer / the Magistrate", req: "protection and residence orders under Sec 18 and 19 of the PWDVA 2005, and immediate shelter or medical help if needed", hl: ["181", "112"],
   g: g("husband|wife|spouse|in-laws|partner|pati|ससुराल|पति", "beat|hit|maar|abuse|violence|torture|dowry|evict|throw out|मारपीट", "home|house|ghar|घर|veedu"),
   laws: [{ law: "PWDVA 2005", sec: "Sec 12 (application), Sec 18 (protection), Sec 19 (residence)", pen: "Breach of protection order: up to 1 year and/or ₹20,000 (Sec 31)" },
          { law: "Bharatiya Nyaya Sanhita 2023", sec: "Sec 85 (cruelty by husband or relatives)", pen: "Up to 3 years and fine" }],
   say: "You are protected under the Domestic Violence Act 2005. You cannot be thrown out of your shared home.",
   steps: ["If in danger, call 112 or 181 now.",
           "Contact the Protection Officer or a magistrate to apply for a protection and residence order.",
           "Keep evidence safe and tell one trusted person."] },
 { id: "wages", type: "other", title: "Unpaid or withheld wages / arbitrary termination", to: "The Labour Inspector-cum-Facilitator / Labour Commissioner of my area", req: "recovery of my unpaid wages and action against the employer under the labour law on wages", hl: ["15100"],
   g: g("salary|wage|pay|tankhwah|sambalam|vetanam|सैलरी|वेतन|சம்பளம்", "withhold|rok|unpaid|pending|nahi mila|terminat|notice|nikal|रोक", "manager|employer|company|office|boss|मालिक"),
   laws: [{ law: "Code on Wages 2019 (successor to Payment of Wages Act 1936)", sec: "Sec 17 (time limit for payment of wages) and the Code’s offences chapter", pen: "Fine on the employer; verify section numbers and amounts" }],
   say: "Withholding wages without lawful reason is an offence under the labour law on wages. You can claim your dues.",
   steps: ["Send a written demand for dues by email or post and keep proof.",
           "Complain to the Labour Commissioner or Inspector of your area.",
           "For free legal help, call 15100."] }
];

const PANIC = /(bachao|bachaao|save me|please help|help me!|maar daal|kill me|jaan se|காப்பாத்து|बचाओ|మమ్మల్ని కాపాడ)/i;
const PHONE_STEP = E[3].steps[1];

function detectLang(t) {
  const sc = { hi: /[\u0900-\u097F]/, ta: /[\u0B80-\u0BFF]/, te: /[\u0C00-\u0C7F]/, kn: /[\u0C80-\u0CFF]/ };
  const found = Object.keys(sc).filter((k) => sc[k].test(t));
  const latin = /[A-Za-z]{3,}/.test(t);
  if (found.length) {
    let code = found[0];
    if (code === "hi" && /(आहे|मला|तुम्ही|नाही रे)/.test(t)) code = "mr";
    return { code, mixed: found.length > 1 || latin };
  }
  const hints = { hi: /\b(hai|mein|nahi|bhaiya|raha|rahe|maang|mujhe|karo|bina|mera)\b/i, ta: /(pannen|pannala|enakku|unga|podala|eduthu|venum|aana)/i, te: /(nenu|naaku|ledu|undi|chesaru|cheyyi|kavali)/i, kn: /(nanna|maadi|beku|illa\b|bekku)/i };
  const hit = Object.keys(hints).filter((k) => hints[k].test(t));
  return { code: hit[0] || "en", mixed: hit.length > 0 && /\b(sir|police|signal|challan|fir|office|manager|salary|helmet)\b/i.test(t) };
}

function score(t) {
  return E.map((e) => ({ e, s: e.g.filter((r) => r.test(t)).length / e.g.length })).filter((x) => x.s >= 1 / 3 && (x.e.type !== "user" || x.e.g[0].test(t))).sort((a, b) => b.s - a.s);
}
const amountsIn = (t) => [...t.matchAll(/(?:₹|rs\.?\s?|rupees?\s?)\s?([\d,]+)|([\d,]+)\s?(?:rupees?|rs\b|रुपये|रुपए|ரூபாய்)/gi)].map((m) => +(m[1] || m[2]).replace(/,/g, "")).filter((n) => n > 0);
const lawOut = (e) => e.laws.map((l) => ({ ...l, source_entry: e.id }));

function analyze(body) {
  body = body || {};
  const text = String(body.text || "").trim();
  const sig = body.signals || {};
  const lang = detectLang(text);
  const base = { schema: "nyaya.analysis.v1", detected_language: lang.code, code_mixed: lang.mixed, transcript_original: text,
    transcript_english: lang.code === "en" ? text : null, transcript_english_note: lang.code === "en" ? undefined : "Needs the translation layer (Bhashini/Sarvam proxy); not included in this engine.",
    disclaimer: DISCLAIMER, kb_status: KB_STATUS };

  if (sig.panic || PANIC.test(text))
    return { ...base, status: "panic", handler: "panic_protect", evidence: { lock_clip: true, protected: true },
      tts: { volume: 0.3, rate: 0.85 },
      spoken_script: "You are safe. Take a breath. If you are in immediate danger, tap the red button to call 112, or whisper what is happening.",
      helplines: hl(["112", "181", "1930", "1800-180-5522"]) };

  const noisy = !text || sig.noise_high || (typeof body.asr_confidence === "number" && body.asr_confidence < 0.65);
  if (noisy)
    return { ...base, status: "noisy", handler: "noise_fallback", audio: { noise_suppression: true, double_beep: true },
      spoken_script: "There is heavy background noise. Please hold the phone closer and repeat in one short sentence, or tap a category below.",
      category_icons: ["Traffic", "Police/FIR", "College/Office", "Home Safety"], helplines: hl(["112"]) };

  const ranked = score(text);
  const top = ranked[0], second = ranked[1];
  const conf = top ? +top.s.toFixed(2) : 0;
  if (!top || conf < 0.5 || (conf < 0.75) || (second && top.s - second.s <= 0.15 && top.s < 1)) {
    const label = top ? top.e.title.toLowerCase() : null;
    return { ...base, status: label ? "needs_confirmation" : "unclear", handler: "readback",
      confidence: conf, confidence_note: "Fraction of expected keyword groups matched, not a probability.",
      candidates: ranked.slice(0, 3).map((x) => ({ id: x.e.id, title: x.e.title, confidence: +x.s.toFixed(2) })),
      spoken_script: label ? "I heard that you have a problem about " + label + ". Say Yes to confirm, or tell me again." : "I could not understand the problem. Please say it again in one short sentence, or tap a category.",
      category_icons: label ? undefined : ["Traffic", "Police/FIR", "College/Office", "Home Safety"], helplines: hl(["112"]) };
  }

  const matched = ranked.filter((x) => x.s >= 0.5).map((x) => x.e);
  const user = matched.filter((e) => e.type === "user");
  const other = matched.filter((e) => e.type === "other");
  const amt = amountsIn(text);
  const maxDemand = amt.length ? Math.max(...amt) : null;
  const liability = user.map((e) => ({ id: e.id, title: e.title, admitted: e.adm ? e.adm.test(text) : false, ...e.laws[0], state_note: e.note,
    amount_check: maxDemand == null ? null : maxDemand > e.max ? "Amount demanded (₹" + maxDemand.toLocaleString("en-IN") + ") is more than the ₹" + e.max.toLocaleString("en-IN") + " fine" : "Amount is within the fine" }));
  const violations = other.map((e) => ({ id: e.id, title: e.title, laws: e.laws }));

  const cands = [...user.map((e) => e.steps[0]), ...other.flatMap((e) => e.steps)];
  if (other.some((e) => e.id === "extortion") && !cands.includes(PHONE_STEP)) cands.splice(2, 0, PHONE_STEP);
  const steps = [...new Set(cands)].slice(0, 3);

  const parts = ["Stay calm."];
  user.forEach((e) => { let s = e.say; const x = liability.find((l) => l.id === e.id); if (x.amount_check && maxDemand > e.max) s += " That is not ₹" + maxDemand.toLocaleString("en-IN") + "."; parts.push(s); });
  if (user.length && other.length) parts.push("You are liable for the official fine, but no one may demand cash or assault you.");
  other.forEach((e) => parts.push(e.say));
  parts.push("First: " + steps[0]);
  let script = parts.join(" ");
  while (script.split(/\s+/).length > 120 && parts.length > 2) { parts.splice(parts.length - 2, 1); script = parts.join(" "); }

  const secs = other.flatMap((e) => e.laws.map((l) => l.sec)).join("; ");
  const draft = other.length ? "To,\n" + other[0].to + "\nSubject: Complaint regarding " + other.map((e) => e.title.toLowerCase()).join("; ") +
    "\nDate: " + new Date().toISOString().slice(0, 10) + "\n\nI, [Name], [Address], wish to report: \"" + text + "\"\nThis appears to attract: " + secs +
    ".\nI request: " + [...new Set(other.map((e) => e.req))].join("; ") + ".\n\n[Signature]" : null;
  const ids = [...new Set(matched.flatMap((e) => e.hl || []))];
  if (!ids.length) ids.push("15100");

  return { ...base, status: "ok", confidence: conf, confidence_note: "Fraction of expected keyword groups matched, not a probability.",
    issues: matched.map((e) => ({ id: e.id, type: e.type === "user" ? "user_liability" : "other_party_violation", title: e.title })),
    accountability: { user_offence: liability, other_party_violation: violations,
      badges: [other.length ? "Victim Protection" : null, user.length ? "User Statutory Liability" : null].filter(Boolean) },
    laws: matched.flatMap(lawOut), spoken_script: script, spoken_word_count: script.split(/\s+/).length,
    action_steps: steps, complaint_draft: draft, helplines: hl(ids),
    evidence: { lock_clip: true, bsa_note: "Preserved as evidence. For court use, obtain a certificate as required by BSA 2023, Sec. 63. A SHA-256 hash alone is not enough." } };
}

function verifyBridge(body) {
  body = body || {};
  const t = String(body.text || "");
  const amounts = amountsIn(t);
  const rule = E.find((e) => e.type === "user" && e.g[0].test(t));
  const flags = amounts.map((a) => rule ? { amount: a, rule: rule.title, section: rule.laws[0].sec, official_fine: rule.laws[0].pen,
      status: a > rule.max ? "exceeds_official_fine" : "within_official_fine" } : { amount: a, status: "unknown_rule", note: "Ask the officer which section applies and request an official e-challan." });
  const known = E.flatMap((e) => e.laws.map((l) => l.sec)).join(" ");
  const mentioned = [...t.matchAll(/(?:sec(?:tion)?\.?|धारा)\s?(\d+[A-Z]?)/gi)].map((m) => ({ section: m[1], in_kb: new RegExp("Sec " + m[1] + "\\b").test(known) }));
  return { schema: "nyaya.bridge_verify.v1", amount_flags: flags, sections_mentioned: mentioned,
    notes: ["Ask for an official e-challan and a receipt.", "Check that a no-entry or relevant sign was actually displayed.", rule && rule.note ? rule.note : "Fine may vary by state. Check the official e-challan portal for your state."],
    translation: "Not performed here. Production path: Bhashini via backend proxy with the legal-term glossary.", disclaimer: DISCLAIMER };
}

const kb = () => ({ status: KB_STATUS, entries: E.map((e) => ({ id: e.id, type: e.type, title: e.title, laws: e.laws })) });
const API = { analyze, verifyBridge, kb, helplines: () => Object.values(H), DISCLAIMER };
if (typeof module !== "undefined" && module.exports) module.exports = API; else root.Nyaya = API;
})(this);
