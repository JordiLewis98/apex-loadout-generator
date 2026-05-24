const legends = [
  "Bloodhound",
  "Gibraltar",
  "Lifeline",
  "Pathfinder",
  "Wraith",
  "Bangalore",
  "Caustic",
  "Mirage",
  "Octane",
  "Wattson",
  "Crypto",
  "Revenant",
  "Loba",
  "Rampart",
  "Horizon",
  "Fuse",
  "Valkyrie",
  "Seer",
  "Ash",
  "Mad Maggie",
  "Newcastle",
  "Vantage",
  "Catalyst",
  "Ballistic",
  "Conduit",
  "Alter",
  "Sparrow",
  "Axle",
];

const weapons = [
  "HAVOC Rifle",
  "VK-47 Flatline",
  "Hemlok Burst AR",
  "R-301 Carbine",
  "Nemesis Burst AR",
  "Alternator SMG",
  "Prowler Burst PDW",
  "R-99 SMG",
  "Volt SMG",
  "C.A.R. SMG",
  "Devotion LMG",
  "M600 Spitfire",
  "Rampage LMG",
  "Triple Take",
  "30-30 Repeater",
  "Bocek Compound Bow",
  "Charge Rifle",
  "Longbow DMR",
  "Sentinel",
  "EVA-8 Auto",
  "Mastiff Shotgun",
  "Mozambique Shotgun",
  "Peacekeeper",
  "RE-45 Auto",
  "P2020",
  "Wingman",
];

const jumpMaster = ["Jordi", "Adam", "Connor"];

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function assignLoadouts(players) {
  const shuffledLegends = shuffle(legends);
  return players.map((name, i) => {
    const shuffledWeapons = shuffle(weapons);
    return {
      name,
      legend: shuffledLegends[i],
      weapons: shuffledWeapons.slice(0, 2),
    };
  });
}

function assignJumpMaster() {
  const shuffleJumpMaster = shuffle(jumpMaster);
  return shuffleJumpMaster[0];
}

function generate() {
  const jumpMaster = assignJumpMaster();
  const loadouts = assignLoadouts(["Jordi", "Connor", "Adam"]);
  const container = document.getElementById("loadouts");
  container.innerHTML = loadouts
    .map(
      ({ name, legend, weapons }) => `
    <div class="card">
      <h2>${name}</h2>
      <div class="legend">${legend}</div>
      <div class="weapon">🔫 ${weapons[0]}</div>
      <div class="weapon">🔫 ${weapons[1]}</div>
    </div>
  `,
    )
    .join("");

  const jm = document.getElementById("jumpMaster");
  jm.innerHTML = `
  <div class="card">
    <div class="label">🪂 Jump Master</div>
    <div class="legend">${jumpMaster}</div>
  </div>
`;
}
generate();
