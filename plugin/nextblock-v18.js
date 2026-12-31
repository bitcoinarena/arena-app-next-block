// GENERATED for bitcoin-arena kanban #7561 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 18 (protocol 40): version 17 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 17, so no handover.
// game_id 1a3e91e30748e7f6a3e16cb6fa7823f9f18733a4a1892e96edb6f787e36c3047
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './nextblock-v17.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V18_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a7000000121320fa51a83d4fe8eec6614def0fbef2f6f515a4b368fd36ea397f0d0cbac6640100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f900103040000000100016f4e6cae2f68428d7f4bc2ac3dc9704f1cdcae728f23059804356e98b15aa9dda5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c89201014750a552cf14c15998461b3c6865e2c3f8ad17efa6a1b24eb49eb258d418eda5fa777b7035b4667504a94d663e096db5715eb042aa2801beeae90730f7677807';
export const MANIFEST_V18 = decodeManifest(fromHex(MANIFEST_V18_HEX));
export const GAME_ID_V18 = gameIdOf(MANIFEST_V18);
const HOSTED = new URL('../hosted-v18/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 17's registration under version 18's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V18, gameId: GAME_ID_V18, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
