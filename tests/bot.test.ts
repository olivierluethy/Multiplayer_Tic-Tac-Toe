import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { chooseMove } from '../src/shared/bot/bot.ts';
import { applyMove, availableMoves, initialState } from '../src/shared/game/board.ts';
import type { GameState } from '../src/shared/game/types.ts';

test('Perfect never loses against any sequence of player moves', () => {
  function play(state: GameState, cells: number[]): void {
    if (state.status !== 'playing') {
      assert.notEqual(state.winner, 'X', `X won after cells ${cells.join(', ')}`);
      return;
    }

    // In Vs. Bot the player opens as X. Explore every reply to the bot's actual move.
    const moves = state.turn === 'X'
      ? availableMoves(state.board)
      : [chooseMove(state.board, 'O', 'perfect', () => 0)];
    for (const index of moves) {
      const result = applyMove(state, index, state.turn);
      assert.ok(result.ok);
      play(result.state, [...cells, index + 1]);
    }
  }

  play(initialState(), []);
});
