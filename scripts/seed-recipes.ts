import { createClient } from "@sanity/client";
import * as fs from "fs";
import * as path from "path";

// Load .env.local manually
const envPath = path.resolve(process.cwd(), ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");
const env: Record<string, string> = {};
for (const line of envContent.split("\n")) {
  const [key, ...rest] = line.split("=");
  if (key && rest.length) env[key.trim()] = rest.join("=").trim().replace(/^["']|["']$/g, "");
}

const client = createClient({
  projectId: env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: env.NEXT_PUBLIC_SANITY_DATASET,
  apiVersion: env.NEXT_PUBLIC_SANITY_API_VERSION,
  token: env.SANITY_API_TOKEN,
  useCdn: false,
});

function step(instruction: string, calloutType: string, calloutNote?: string) {
  return { _type: "object", _key: Math.random().toString(36).slice(2), instruction, calloutType, ...(calloutNote ? { calloutNote } : {}) };
}

function group(groupName: string, items: string[]) {
  return { _type: "object", _key: Math.random().toString(36).slice(2), groupName, items };
}

const recipes = [
  {
    _type: "recipe",
    title: "Beef Wellington with Foie Gras",
    slug: { _type: "slug", current: "beef-wellington-foie-gras" },
    source: "Menu Martyr Original",
    description: "Filet mignon, duxelles, foie gras, and ham wrapped in puff pastry and baked to medium-rare. The devil lives in moisture control, temperature timing, and the moment you commit to the oven. There is no going back. The pastry doesn't care about your feelings.",
    painRating: 4,
    timeCommitment: "3–4 hours. The pastry doesn't care that you're tired.",
    yield: "4–6 servings",
    skillPrerequisites: [
      "high-heat searing without steaming",
      "moisture control in duxelles",
      "puff pastry handling (cold, always cold)",
      "internal temperature precision",
      "tight plastic-wrap rolling",
    ],
    ingredientGroups: [
      group("Beef & Savory Core", [
        "1 beef fillet, 700–800g, tied at 2-inch intervals",
        "1 tbsp Dijon mustard",
        "1 tbsp olive oil",
        "10g salt",
        "5g freshly ground black pepper",
        "120g Jamón or prosciutto, thinly sliced",
        "80–100g foie gras, sliced or mousse",
      ]),
      group("Duxelles", [
        "500g cremini mushrooms, finely chopped",
        "2 shallots, finely minced",
        "1 clove garlic, minced",
        "30g butter",
        "10ml dry sherry or cognac",
        "1 tsp fresh thyme leaves",
        "Salt and pepper to taste",
      ]),
      group("Puff Pastry & Glaze", [
        "450g puff pastry, thawed but cold",
        "1 egg yolk + 1 tbsp milk (egg wash)",
        "1 tbsp flour for dusting",
      ]),
      group("Red-Wine Reduction", [
        "150ml dry red wine (Bordeaux or Burgundy)",
        "1 shallot, finely minced",
        "10ml cognac",
        "100ml veal or beef demi-glace",
        "10g cold butter for finishing",
      ]),
    ],
    steps: [
      step(
        "Pat the fillet dry and season aggressively with salt and pepper. Sear in screaming-hot oil, turning to brown all sides. Pull at rare — the oven finishes it. Cool completely on a rack, brush with Dijon, then chill 10–15 minutes.",
        "none"
      ),
      step(
        "Sweat shallot and garlic in butter until soft. Add mushrooms, thyme, salt, and pepper; cook on medium-high until every drop of liquid is gone. Every. Single. Drop. Deglaze with sherry and cook until dry again. Cool completely.",
        "dont-blow-it",
        "Wet duxelles will destroy the pastry from the inside. If there's any moisture left, keep cooking. This is non-negotiable."
      ),
      step(
        "Lay prosciutto on plastic wrap; spread duxelles evenly over it. Place chilled beef on top, lay foie gras over the duxelles-covered beef. Roll tightly using the plastic wrap to shape into a perfect cylinder. Chill 20–30 minutes.",
        "dont-blow-it",
        "This roll must be tight. Any air pockets will collapse under heat. Take your time."
      ),
      step(
        "Roll puff pastry into a rectangle large enough to envelop the beef. Unwrap the beef roll, place on the pastry, fold dough over and seal edges. Flip seam-side down, chill again 20–30 minutes before baking.",
        "timing-matters",
        "Cold pastry = defined layers. Warm pastry = greasy mess. If it's not cold when it hits the oven, you've already lost."
      ),
      step(
        "Preheat oven to 200°C (400°F). Brush with egg wash, cut vents, bake 25–30 minutes for medium-rare. Target internal temp: 48–50°C (118–122°F). Rest 10–15 minutes before slicing.",
        "point-of-no-return",
        "Once it's in the oven, the outcome is already decided. You either did the prep right or you didn't. Rest it fully — cut early and you lose all the juices."
      ),
      step(
        "While it rests, sauté shallot in butter; deglaze with red wine, reduce by half. Add cognac, reduce slightly, add demi-glace. Simmer until glossy, whisk in cold butter at the end. This is your insurance policy.",
        "none"
      ),
    ],
  },
  {
    _type: "recipe",
    title: "Classic French Napoleon (Mille-Feuille)",
    slug: { _type: "slug", current: "classic-french-napoleon-mille-feuille" },
    source: "Menu Martyr Original",
    description: "Three layers of impossibly crisp, caramel-topped puff pastry with two thick layers of vanilla pastry cream, finished with striped white and chocolate glaze. The challenge: nail the pastry bake, get the cream texture perfect, and build a structure that doesn't collapse when a guest breathes on it.",
    painRating: 4,
    timeCommitment: "3–4 hours active, overnight chill. Start the day before.",
    yield: "8–10 servings",
    skillPrerequisites: [
      "puff pastry baking with weight control",
      "pastry cream (crème pâtissière)",
      "caramelization control under the broiler",
      "piping technique",
      "precision layering under pressure",
    ],
    ingredientGroups: [
      group("Puff Pastry Base", [
        "450g puff pastry, thawed but cold",
        "50g granulated sugar for caramelizing",
      ]),
      group("Vanilla Pastry Cream", [
        "2 cups whole milk",
        "1 vanilla bean (or 1½ tsp extract)",
        "4 egg yolks",
        "½ cup granulated sugar",
        "¼ cup cornstarch",
        "Pinch of salt",
        "2 tbsp butter",
      ]),
      group("Glaze", [
        "1 cup powdered sugar",
        "2–3 tbsp milk",
        "1 tbsp light corn syrup",
        "1 tbsp unsalted butter, melted",
        "1 tbsp cocoa powder for chocolate stripe",
      ]),
    ],
    steps: [
      step(
        "Roll pastry to 3–4mm thick, cut into 3 equal rectangles. Place on parchment, prick all over with a fork, cover with another sheet of parchment and a second tray to control rise. Bake at 180°C (350°F) for 20–25 minutes until golden. Remove top tray and finish until genuinely crisp — not soft, not pale. Cool completely.",
        "dont-blow-it",
        "Underbaked pastry will go soggy under the cream within an hour. It must be fully crisp and dry all the way through. If in doubt, give it another 5 minutes."
      ),
      step(
        "Split vanilla bean, scrape seeds into milk, heat until almost boiling. Whisk yolks, sugar, cornstarch, and salt until pale. Temper with hot milk, return to pan, cook until thick bubbling cream. Off heat, whisk in butter. Cover surface directly with plastic wrap — no air gaps — and chill minimum 2–4 hours.",
        "timing-matters",
        "The plastic must touch the cream surface. Any air contact forms a skin that ruins the texture. Chill it fully before assembly — warm cream destroys the pastry layers."
      ),
      step(
        "Lay one pastry layer on a board, pipe or spread pastry cream in a thick, even layer leaving a small border. Top with second pastry layer and repeat cream. Finish with the caramelized top layer. Chill at least 1–2 hours, overnight is better.",
        "point-of-no-return",
        "Once assembled, the pastry starts absorbing moisture. It will not wait for you. Serve within 4–6 hours of final assembly or accept a soggy outcome."
      ),
      step(
        "Mix powdered sugar, milk, corn syrup, and butter until thick but pourable. Reserve ¼ and mix with cocoa. Pour white glaze over top, then stripe chocolate using a piping bag or paper cone. Drag a toothpick through the stripes for the classic feathered effect. Slice with a sharp serrated knife using one firm stroke — don't saw.",
        "none"
      ),
    ],
  },
  {
    _type: "recipe",
    title: "Gâteau Saint-Honoré",
    slug: { _type: "slug", current: "gateau-saint-honore" },
    source: "Menu Martyr Original",
    description: "A puff-pastry base ringed with caramel-glazed choux puffs, filled with crème diplomat, and finished with whipped cream rosettes. It requires five separate preparations made in the right order, assembled while caramel is live and unforgiving. One component goes wrong and the whole thing follows. This is not a recipe. It's an exam.",
    painRating: 5,
    timeCommitment: "5–6 hours. Multi-component. This is a life choice, not a weekend project.",
    yield: "10–12 servings",
    skillPrerequisites: [
      "choux pastry (panade method)",
      "live caramel work — hot sugar burns are a when, not an if",
      "crème diplomat (pastry cream folded with whipped cream)",
      "puff pastry baking",
      "structural assembly under time pressure",
      "piping precision",
    ],
    ingredientGroups: [
      group("Puff Pastry Base", [
        "450g puff pastry, thawed but cold",
        "20g granulated sugar",
      ]),
      group("Choux Pastry", [
        "125ml water",
        "60g butter",
        "1 tsp sugar",
        "1 pinch salt",
        "75g bread flour",
        "3 large eggs",
      ]),
      group("Crème Diplomat", [
        "500ml whole milk",
        "1 vanilla bean (or 1½ tsp extract)",
        "75g sugar",
        "3 egg yolks",
        "30g cornstarch",
        "250ml whipping cream, stabilized",
      ]),
      group("Caramel", [
        "150g granulated sugar",
        "65ml water",
      ]),
      group("Finishing", [
        "Whipped cream for rosettes",
        "Optional: salted-caramel crème diplomat layer",
      ]),
    ],
    steps: [
      step(
        "Boil water, butter, sugar, and salt. Add flour all at once and cook, stirring constantly, until the dough pulls from the sides and a film forms on the pan. Cool 10 minutes, then beat in eggs one at a time until smooth, glossy, and the dough falls in a slow ribbon. Pipe small puffs (1–1.5cm) on parchment, chill 10 minutes, bake at 190°C (375°F) until fully golden and hollow-sounding when tapped. Cool completely before filling.",
        "dont-blow-it",
        "Underbaked choux collapses the moment it cools. Tap the bottom — it must sound hollow. If it doesn't, put it back in. Filled with cream, a soft puff is a structural failure waiting to happen."
      ),
      step(
        "Roll pastry into a ring, place on parchment, and chill 20 minutes before baking. Bake at 180°C until golden. Sprinkle with sugar and caramelize briefly under the broiler. Watch it constantly — there are 10 seconds between caramelized and ruined.",
        "timing-matters",
        "The ring must be cold going into the oven and fully baked before the choux gets assembled on top. Sequence matters. Do not rush this component to get to the 'fun' parts."
      ),
      step(
        "Cook sugar and water to light amber caramel — not too dark or it will be bitter and brittle. Working fast, dip the top of each filled choux puff in caramel, then press upright around the edge of the puff-pastry ring. You have about 2 minutes before the caramel sets. Get your puffs positioned and don't move them after they stick.",
        "point-of-no-return",
        "Caramel at working temperature is around 160°C. It will burn you. Work deliberately. Once a puff is glued it cannot be repositioned without destroying the structure. Commit to each placement."
      ),
      step(
        "Fill the center of the ring with crème diplomat to 1cm below the top of the choux puffs. Pipe whipped cream rosettes on top and between puffs. Drizzle with remaining caramel or chocolate if desired. Serve within 2–3 hours — caramel softens over time and the puffs will begin to weep.",
        "point-of-no-return",
        "This dessert has a clock on it the moment you fill it. There is no making it the night before. You build it, you serve it."
      ),
    ],
  },
];

async function seed() {
  console.log("Seeding Menu Martyr recipes...\n");

  for (const recipe of recipes) {
    try {
      // Delete existing doc with same slug if it exists
      const existing = await client.fetch(
        `*[_type == "recipe" && slug.current == $slug][0]._id`,
        { slug: recipe.slug.current }
      );
      if (existing) {
        await client.delete(existing);
        console.log(`Deleted existing: ${recipe.title}`);
      }

      const created = await client.create(recipe);
      console.log(`✓ Created: ${recipe.title} (${created._id})`);
    } catch (err) {
      console.error(`✗ Failed: ${recipe.title}`, err);
    }
  }

  console.log("\nDone. Check http://localhost:3000 to see your recipes.");
}

seed();
