// GENERATED for bitcoin-arena kanban #6029 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 15 (protocol 40): version 14 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 14, so no handover.
// game_id 1856b5da49acd0ac3833e8fa0c28e8f5034cd7cb42761248cfc0d47d97397a63
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './nextblock-v14.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V15_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a70000000fbf570d520ac0258143365f71c16be0ae4e15083c30584004d67175c731a38dc60100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f90010304000000010001d8e0589fc017527674b979a6ede59d284ed8c40ffc7cd82848e946e75d52e4a0a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920101a7fbe30e0b3a93f3bc8252a2303649a79796a6a73ff65946ecd32b29da1e7076ba1d69022beca8b86a68349fd85f691e8304e114f4b590f8e435d7628dfda305';
export const MANIFEST_V15 = decodeManifest(fromHex(MANIFEST_V15_HEX));
export const GAME_ID_V15 = gameIdOf(MANIFEST_V15);
const HOSTED = new URL('../hosted-v15/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 14's registration under version 15's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V15, gameId: GAME_ID_V15, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
