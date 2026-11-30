// SPDX-License-Identifier: LicenseRef-Bitcoin-Arena-1.0
// Copyright (c) 2026 The Bitcoin Arena authors. See LICENSE.
// NEXT BLOCK VERSION 9 (bitcoin-arena kanban #4044): version 8 in every term under a new game id - only the version and the parent differ,
// and its registration is version 8's (no rule of its own); the signed manifest stands on version 8 and the app hosts it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { MANIFEST_V8, GAME_ID_V8, GAME as V8 } from '../plugin/nextblock-v8.js';
import { GAME as V9, MANIFEST_V9, GAME_ID_V9 } from '../plugin/nextblock-v9.js';
import { KNOWN_GAME as K8 } from '../plugin/known-v8.js';
import { KNOWN_GAME as K9 } from '../plugin/known-v9.js';
import { manifestV9Body } from '../tools/sign-manifest-v9.mjs';
import { encodeManifestBody, manifestStands } from 'arena-sdk/manifest';
import { toHex } from 'arena-sdk/hash';
import { verifyEd25519 } from 'arena-sdk/ed25519';

test('#4044 version 9 is version 8 in every term but version and parent, signed by the same key, and stands on it', () => {
  const { version: a, parentManifestId: pa, signature: sa, ...rest9 } = MANIFEST_V9;
  const { version: b, parentManifestId: pb, signature: sb, ...rest8 } = MANIFEST_V8;
  void sa; void sb; void pb;
  assert.equal(a, 9); assert.equal(b, 8);
  assert.equal(toHex(pa), toHex(GAME_ID_V8));
  assert.deepEqual(rest9, rest8, 'every other term is version 8\'s');
  assert.notEqual(toHex(GAME_ID_V9), toHex(GAME_ID_V8));
  assert.equal(toHex(encodeManifestBody(MANIFEST_V9)), toHex(encodeManifestBody(manifestV9Body())), 'the signed bytes are the tool\'s body');
  const stands = manifestStands(MANIFEST_V9, { verify: verifyEd25519, parentOf: (id) => (toHex(id) === toHex(GAME_ID_V8) ? MANIFEST_V8 : null) });
  assert.equal(stands.ok, true, stands.why);
});

test('#4044 its registration and known entry are version 8\'s under the new id, and app.json hosts it', () => {
  const { manifest: m9, gameId: g9, ...r9 } = V9;
  const { manifest: m8, gameId: g8, ...r8 } = V8;
  void m9; void m8; void g8;
  assert.deepEqual(r9, r8, 'no rule of its own');
  assert.equal(toHex(g9), toHex(GAME_ID_V9));
  assert.deepEqual(Object.keys(K9).sort(), Object.keys(K8).sort());
  assert.deepEqual(K9.sharedWorld, K8.sharedWorld);
  const app = JSON.parse(readFileSync(new URL('../app.json', import.meta.url), 'utf8'));
  assert.ok(app.registrations.includes('plugin/nextblock-v9.js'));
});
