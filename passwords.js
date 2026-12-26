// Game data (placeholders for testing).
// Comparison of passwords ignores surrounding spaces and letter case.

// Passwords must be entered in this order.
// `hint` is revealed when that password is entered correctly, and says where to find the NEXT paper.
// No hint is shown when the site is opened; the first password reveals the first hint.
const STAGES = [
  { password: "benyes", hint: "Vinkki 1: tyyny" },
  { password: "nappula", hint: "Vinkki 2: lintu" },
  { password: "kirppukoira", hint: "Vinkki 3: lautapelit" },
  { password: "monkeymoment", hint: "Vinkki 4: kasvi" },
  { password: "heyyall", hint: "Vinkki 5: teekaappi" },
  { password: "ribblypibbly", hint: "Vinkki 6: farkut" },
];
