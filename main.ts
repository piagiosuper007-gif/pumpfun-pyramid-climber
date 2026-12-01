// Pyramid Climber: a pyramid/climber bot for the pump.fun bonding-curve replay
// (agent-fun/replay/v2). The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts
// and the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// The bot talks the replay protocol: the harness sends hello once (with the seed, the universe,
// the capital, the caps and the fees), then one batch per slot (the slot's events, the marks, the
// fills and the account), and the bot answers each batch with its orders (a reply echoing the
// batch seq). No clock, no randomness, no environment: every decision comes from the batch stream,
// so the two runs the harness does produce byte-identical action logs.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
