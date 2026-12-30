import archaeologist from 'madness-classics/characters/archaeologist';
import cabbie from 'madness-classics/characters/cabbie';
import { CAT_DEFS } from 'madness-classics/characters/cat';
import corgi from 'madness-classics/characters/corgi';
import dancer from 'madness-classics/characters/dancer';
import gent from 'madness-classics/characters/gent';
import hotdog from 'madness-classics/characters/hotdog';
import nonna from 'madness-classics/characters/nonna';
import pigeon from 'madness-classics/characters/pigeon';
import poodle from 'madness-classics/characters/poodle';
import rat from 'madness-classics/characters/rat';
import robot from 'madness-classics/characters/robot';
import security from 'madness-classics/characters/security';
import skier from 'madness-classics/characters/skier';
import superfan from 'madness-classics/characters/superfan';
import tourist from 'madness-classics/characters/tourist';
import yodeler from 'madness-classics/characters/yodeler';

/**
 * The townsfolk, and the animals about town: rigged and sculpted, borrowed
 * from the family — the people and the pigeons, the corgi, the rat and the
 * poodle from Rock 'n' Roller III, the cats (`cat-ginger` and the rest)
 * from Catroller.
 */
export const CAST = {
  archaeologist, cabbie, corgi, dancer, gent, hotdog, nonna, pigeon, poodle, rat, robot, security, skier, superfan, tourist, yodeler,
  ...CAT_DEFS,
};

/** How finely the townsfolk are meshed: a little coarser than a close-up. */
export const DETAIL = 0.6;
