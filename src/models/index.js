import { ODDS } from 'madness-classics/scenery/odds';
import { OIL } from 'madness-classics/scenery/oil';
import { STREET } from 'madness-classics/scenery/street';
import { truckwheel, VEHICLES, wheel } from 'madness-classics/scenery/vehicles';

/** How much coarser than sculpted a model is meshed, by name: the seeds, a couple of hundred of them and tiny on screen. */
const COARSE = { seed: 1.8 };

/** How much coarser a vehicle's far version (`sedan-far`) is: what the traffic draws away from the hamster. */
export const FAR = 2.2;

/**
 * Every sculpted model, by name; and each vehicle again, coarser, for far
 * off, and without its wheels (`sedan-body`), for the traffic near by,
 * whose wheels (`wheel`, `truckwheel`) go round.
 */
export const MODELS = Object.fromEntries([
  ...Object.entries({ ...VEHICLES, ...STREET, ...OIL, ...ODDS, wheel, truckwheel }).map(([name, def]) => [name, { coarse: COARSE[name] ?? 1, ...def }]),
  ...Object.entries(VEHICLES).map(([name, def]) => [`${name}-far`, { ...def, name: `${def.name}-far`, coarse: FAR }]),
  ...Object.values(VEHICLES).map((def) => [def.body.name, def.body]),
]);
