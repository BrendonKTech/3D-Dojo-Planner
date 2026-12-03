/* 3D Dojo Planner: room catalog
   Loaded as a classic script (not a module) so the page also works when
   opened straight from disk. Top-level consts are shared between the
   scripts in index.html, in load order.

   ROOM MEASUREMENTS
   Room bounds, door positions, heights, capacity, energy and build times
   come from DojoCAD by buff0000n (https://github.com/buff0000n/dojocad),
   which were measured in-game. Used under the MIT License:

   MIT License

   Copyright (c) 2019 buff0000n

   Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files (the "Software"), to deal
   in the Software without restriction, including without limitation the rights
   to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
   copies of the Software, and to permit persons to whom the Software is
   furnished to do so, subject to the following conditions:

   The above copyright notice and this permission notice shall be included in all
   copies or substantial portions of the Software.

   THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
   IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
   FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
   AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
   LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
   OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
   SOFTWARE.
*/

const CATS = {
    hall: { label: 'Clan Halls', color: 0xd9a441 },
    connector: { label: 'Connectors', color: 0x8b9ab0 },
    reactor: { label: 'Power', color: 0xe8d44d },
    barracks: { label: 'Barracks', color: 0xc8564b },
    lab: { label: 'Research', color: 0x3fb8c9 },
    interactive: { label: 'Interactive', color: 0xe07b39 },
    garden: { label: 'Gardens', color: 0x5fae6e },
    deco: { label: 'Decorative Halls', color: 0x9b7bd4 },
    old: { label: 'Discontinued', color: 0xa08f74 },
};

const ROOMS = [];
function room(id, name, cat, cap, energy, build, opts, bounds, doors) {
    ROOMS.push({
        id, name, cat, cap, energy, build, ...opts,
        bounds: bounds.map(([x1, z1, x2, z2, y1, y2, hidden]) => ({
            // CHANGED (chapter 03): was "y1:Math.max(x1, x2)", so x2 was missing. The later
            // "y1" in this object overwrote it, which is why nothing errored. Caught by rooms.test.js.
            x1:Math.min(x1, x2), z1:Math.min(z1, z2), x2:Math.max(x1, x2), z2:Math.max(z1, z2), y1, y2, hidden: !!hidden })),
        doors: doors.map(([x, z, floor, ox, oz]) => ({ x, z, floor, ox, oz})),
    })
}

// Clan Halls
room("clan_hall", "Clan Hall", 'hall', 100, 5, 24, { max: 1 },
  [[-8, -32, 8, 32, -12, 24], [-17, -16, 17, 16, -12, 24]],
  [[0, 32, 0, 0, 1], [0, -32, 0, 0, -1]]);
room("great_hall", "Clan Great Hall", 'hall', 200, -2, 24, { max: 1 },
  [[-17, -32, 17, 32, -12, 24]],
  [[0, 32, 0, 0, 1], [0, -32, 0, 0, -1]]);
room("greater_hall", "Clan Greater Hall", 'hall', 200, -2, 24, { max: 1 },
  [[-24, -32, 24, 32, -12, 24], [-40, -12, 40, 12, -12, 24]],
  [[0, 32, 0, 0, 1], [0, -32, 0, 0, -1]]);
room("grand_hall", "Clan Grand Hall", 'hall', 200, -2, 24, { max: 1 },
  [[-31.5, -31.5, 31.5, 31.5, -8, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("grandest_hall", "Clan Grandest Hall", 'hall', 200, -2, 24, { max: 1 },
  [[-31.5, -31.5, 31.5, 31.5, -8, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);

// Connectors
room("hallway", "Straight Hallway", 'connector', -1, -1, 12, {},
  [[-7, -8, 7, 8, 0, 8]],
  [[0, 8, 0, 0, 1], [0, -8, 0, 0, -1]]);
room("ext_hallway", "Extended Straight Hallway", 'connector', -2, -2, 12, {},
  [[-7, -16, 7, 16, 0, 8]],
  [[0, 16, 0, 0, 1], [0, -16, 0, 0, -1]]);
room("elbow", "Elbow Connector", 'connector', -1, -1, 12, {},
  [[-4, -4, 16, 7, 0, 8], [-4, -4, 7, 16, 0, 8]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0]]);
room("t_conn", "T-Shaped Connector", 'connector', -5, -2, 12, {},
  [[-7, -16, 7, 16, 0, 8], [-7, -7, 16, 7, 0, 8]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1]]);
room("cross", "Cross Connector", 'connector', -10, -3, 12, {},
  [[-16, -7, 16, 7, 0, 8], [-7, -16, 7, 16, 0, 8]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("elevator", "Elevator", 'connector', -2, -2, 12, { note: "Both doors face the same way, one floor apart. Press R while placing to attach by the lower door (goes up) or the upper door (goes down)." },
  [[-7, -10, 7, 12, -24, 80]],
  [[0, 12, 0, 0, 1], [0, 12, 1, 0, 1]]);

// Power
room("reactor", "Reactor", 'reactor', -5, 25, 12, { note: "Each reactor adds +25 Energy." },
  [[-16, -16, 16, 16, -28, 36]],
  [[0, 16, 0, 0, 1]]);

// Barracks
room("b_shadow", "Shadow Barracks", 'barracks', -1, -1, 24, { tier: 1, max: 1, note: "Lets the clan grow to Shadow tier (up to 30 members)." },
  [[-16, -18, 16, 18, -6, 8]],
  [[0, 18, 0, 0, 1]]);
room("b_storm", "Storm Barracks", 'barracks', -1, -1, 24, { tier: 2, max: 1, req: ["b_shadow"], note: "Lets the clan grow to Storm tier (up to 100 members).", unverified: true },
  [[-16, -18, 16, 18, -6, 8]],
  [[0, 18, 0, 0, 1]]);
room("b_mountain", "Mountain Barracks", 'barracks', -1, -1, 24, { tier: 3, max: 1, req: ["b_storm"], note: "Lets the clan grow to Mountain tier (up to 300 members).", unverified: true },
  [[-16, -18, 16, 18, -12, 8]],
  [[0, 18, 0, 0, 1]]);
room("b_moon", "Moon Barracks", 'barracks', -1, -1, 24, { tier: 4, max: 1, req: ["b_mountain"], note: "Lets the clan grow to Moon tier (up to 1,000 members).", unverified: true },
  [[-16, -18, 16, 18, -18, 8]],
  [[0, 18, 0, 0, 1]]);

// Research 
room("oracle", "Oracle", 'lab', -2, -5, 24, { note: "Required before any research lab." },
  [[-14, -14, 14, 15, -16, 12]],
  [[0, 15, 0, 0, 1]]);
room("bio_lab", "Bio Lab", 'lab', -2, -5, 24, { req: ["oracle"] },
  [[-14, -15, 14, 14, 0, 12]],
  [[0, 14, 0, 0, 1]]);
room("chem_lab", "Chem Lab", 'lab', -2, -5, 24, { req: ["oracle"] },
  [[-14, -15, 14, 16, -16, 16]],
  [[0, 16, 0, 0, 1]]);
room("energy_lab", "Energy Lab", 'lab', -2, -5, 24, { req: ["oracle"] },
  [[-14, -15, 14, 14, 0, 16]],
  [[0, 14, 0, 0, 1]]);
room("orokin_lab", "Orokin Lab", 'lab', -2, -5, 24, { req: ["oracle"] },
  [[-16, -28, 16, 26, -16, 28]],
  [[0, 26, 0, 0, 1]]);
room("tenno_lab", "Tenno Lab", 'lab', -2, -5, 24, { req: ["oracle"] },
  [[-11, -10, 11, 9, 0, 8]],
  [[0, 9, 0, 0, 1]]);
room("dagath", "Dagath's Hollow", 'lab', -2, -5, 24, { req: ["tenno_lab"] },
  [[-5, 19, 5, 27, 0, 8], [-23, -28, 23, 19, -8, 30]],
  [[0, 27, 0, 0, 1]]);
room("ventkids", "Ventkids' Bash Lab", 'lab', -2, -5, 24, { req: ["tenno_lab"] },
  [[-8, -10, 8, 8, 0, 8], [-2, -15, 2, -10, 0, 8]],
  [[0, 8, 0, 0, 1]]);

// Interactive
room("dry_dock", "Dry Dock", 'interactive', -20, -6, 24, { max: 1, note: "A huge multi-storey hangar. Its launch lane in front is kept clear too. The 16 m along its main door only goes 30 m below the doors (from in-game tests); the rest goes 80 m down." },
  [[-127.5, -128, 127.5, 112, -80, 200], [-127.5, 112, 127.5, 127.5, -30, 200], [-128, -16, 128, 16, 0, 32], [-16, 128, 16, 96, 0, 32], [-32, -96, 32, -35, -200, -144], [-127.5, -1279.5, 127.5, -95.5, -200, 200, 1]],
  [[0, 128, 0, 0, 1], [128, 0, 0, 1, 0], [-128, 0, 0, -1, 0]]);
room("crimson", "Crimson Branch", 'interactive', -2, -4, 24, { note: "Kuva Lich / Sister trading." },
  [[-30, 1, 30, -28, 0, 12], [-16, 16, 16, -28, 0, 12]],
  [[0, 16, 0, 0, 1]]);
room("dueling", "Dueling Room", 'interactive', -10, -10, 24, {},
  [[-16, -15.5, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1]]);
room("observatory", "Observatory", 'interactive', -2, -5, 24, { unverified: true },
  [[-50, -74, 50, 73, -36, 52], [-6, 72, 6, 80, -32, 52]],
  [[0, 80, 0, 0, 1]]);
room("obstacle", "Obstacle Course", 'interactive', -10, -10, 24, {},
  [[-82, -98, 82, 94, -24, 24], [-8, 94, 8, 98, -24, 24]],
  [[0, 98, 0, 0, 1]]);
room("obstacle_arch", "Obstacle Course Architect", 'interactive', 0, -2, 24, { max: 5, unverified: true },
  [[-76, -78, 76, 72, 0, 50], [-6, 72, 6, 82, 0, 12]],
  [[0, 82, 0, 0, 1]]);

// Gardens 
room("sg_aestas_water", "Aestas Water Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_autumn_stone", "Autumn Stone Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_castitas_water", "Castitas Water Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_equinox_water", "Equinox Water Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_humilitas_water", "Humilitas Water Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_industria_water", "Industria Water Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_stone_sand", "Stone Sand Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("sg_wooden_sand", "Wooden Sand Garden", 'garden', -10, -6, 12, { group: "Small garden" },
  [[-16, -16, 16, 16, 0, 20]],
  [[0, 16, 0, 0, 1], [16, 0, 0, 1, 0], [0, -16, 0, 0, -1], [-16, 0, 0, -1, 0]]);
room("lg_caritas_water", "Caritas Water Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_junno_water", "Junno Water Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_leto", "Leto Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_mosaic", "Mosaic Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_soleto", "Soleto Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_temperantia_water", "Temperantia Water Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("lg_vosen_water", "Vosen Water Garden", 'garden', -15, -8, 12, { group: "Large garden", unverified: true },
  [[-32, -4, 32, 4, 0, 20], [-4, -32, 4, 32, 0, 20], [-24, -24, 24, 24, 0, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);

// Decorative Halls
room("temple_honor", "Temple of Honor", 'deco', -2, -5, 24, { unverified: true },
  [[-32, -8, 32, 8, 0, 20], [-8, -32, 8, 32, 0, 20], [-16, -16, 16, 16, 0, 20], [-17, -17, 17, 17, 8, 20]],
  [[0, 32, 0, 0, 1], [32, 0, 0, 1, 0], [0, -32, 0, 0, -1], [-32, 0, 0, -1, 0]]);
room("inspiration", "Inspiration Hall", 'deco', 100, -1, 24, { max: 3 },
  [[-32, -32, 32, 32, -12, 46]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("open_space", "Open Space", 'deco', -2, -5, 24, { unverified: true },
  [[-76, -80, 76, 73, -64, 80], [-6, 73, 6, 82, 0, 12]],
  [[0, 82, 0, 0, 1]]);
room("courtiers", "Courtier's Bliss", 'deco', 200, -5, 24, { max: 1, unverified: true },
  [[-16, -14, 16.5, 16, -12, 18]],
  [[0, 16, 0, 0, 1]]);
room("duviri_cave", "Duviri Cave", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -22, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("earth_forest", "Earth Forest Chamber", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -63.5, 31.5, 63.5, -22, 68], [-32, -40, 32, -56, 0, 8], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-32, 56, 32, 40, 0, 8], [-8, -64, 8, 64, 0, 8]],
  [[0, 64, 0, 0, 1], [32, 48, 0, 1, 0], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [32, -48, 0, 1, 0], [0, -64, 0, 0, -1], [-32, -48, 0, -1, 0], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0], [-32, 48, 0, -1, 0]]);
room("galleon", "Galleon Chamber", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -26, 34], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("harbinger", "Harbinger's Pass", 'deco', 200, -5, 24, { max: 1, unverified: true },
  [[-16, -32, 16.5, 16, -12, 18]],
  [[0, 16, 0, 0, 1]]);
room("infested", "Infested Chamber", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -12, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("kuva_ast", "Kuva Asteroid", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -8, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("entrati", "Orokin Entrati Audience Chamber", 'deco', 200, -2, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -12, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("orokin_tower", "Orokin Tower Chamber", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -32, 70], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("ostron_cove", "Ostron Cove", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -38, 31.5, 31.5, -12, 32], [-31, -86, 31, -38, -12, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, 32, 8, 24, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("starlight", "Starlight Market", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -12, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);
room("uranus", "Uranus Chamber", 'deco', 200, -5, 24, { unverified: true },
  [[-31.5, -31.5, 31.5, 31.5, -20, 32], [-32, -24, 32, -8, 0, 8], [-32, 8, 32, 24, 0, 8], [-8, -32, 8, 32, 0, 8]],
  [[0, 32, 0, 0, 1], [32, 16, 0, 1, 0], [32, -16, 0, 1, 0], [0, -32, 0, 0, -1], [-32, -16, 0, -1, 0], [-32, 16, 0, -1, 0]]);

// ---- Discontinued ------------------------------------------------
// Rooms from the original dojo that can't be built any more, but still stand
// in older clans' dojos. old: true marks them; like: names the current room
// they are drawn like.
const OLD_NOTE = "Discontinued: can't be built any more, but older dojos still have it.";
room("old_clan_hall", "(Old) Clan Hall", 'old', 100, 5, 0, { old: true, like: "clan_hall", unverified: true, note: OLD_NOTE },
  [[-18.25, -32.25, 18.25, 1.75, -8, 24], [-26, 1.75, 26, 32.25, -8, 24]],
  [[0, 32.25, 0, 0, 1], [0, -32.25, 0, 0, -1]]);
room("old_great_hall", "(Old) Clan Great Hall", 'old', 0, 0, 0, { old: true, like: "great_hall", unverified: true, note: OLD_NOTE },
  [[-24, -32, 24, 32, -8, 24], [-35, -24, 35, 24, -8, 24]],
  [[0, 32, 0, 0, 1], [0, -32, 0, 0, -1]]);
room("old_cross", "(Old) Cross Connector", 'old', 0, 0, 0, { old: true, like: "cross", unverified: true, note: OLD_NOTE },
  [[-18.25, -18.25, 18.25, 18.25, -8, 24]],
  [[0, 18.25, 0, 0, 1], [18.25, 0, 0, 1, 0], [0, -18.25, 0, 0, -1], [-18.25, 0, 0, -1, 0]]);
room("old_t_conn", "(Old) T-shaped Connector", 'old', 0, 0, 0, { old: true, like: "t_conn", unverified: true, note: OLD_NOTE },
  [[-8.25, -18.25, 18.25, 18.25, -8, 24]],
  [[0, 18.25, 0, 0, 1], [18.25, 0, 0, 1, 0], [0, -18.25, 0, 0, -1]]);
room("old_hallway", "(Old) Straight Hallway", 'old', 0, 0, 0, { old: true, like: "hallway", unverified: true, note: OLD_NOTE },
  [[-6, -6.25, 6, 6.25, -8, 24]],
  [[0, 6.25, 0, 0, 1], [0, -6.25, 0, 0, -1]]);
room("old_elbow", "(Old) Elbow Connector", 'old', 0, 0, 0, { old: true, like: "elbow", unverified: true, note: OLD_NOTE },
  [[-8.25, -8.25, 18.25, 18.25, -8, 24]],
  [[0, 18.25, 0, 0, 1], [18.25, 0, 0, 1, 0]]);
room("old_reactor", "(Old) Reactor", 'old', 0, 25, 0, { old: true, like: "reactor", unverified: true, note: OLD_NOTE + " Each one adds +25 Energy." },
  [[-10, -15, 10, 15, -8, 24]],
  [[0, 15, 0, 0, 1]]);

const ROOM_BY_ID = Object.fromEntries(ROOMS.map(r => [r.id, r]));