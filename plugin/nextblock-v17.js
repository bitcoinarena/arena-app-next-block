// GENERATED for bitcoin-arena kanban #7561 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 17 (protocol 40): version 16 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 16, so no handover.
// game_id 1320fa51a83d4fe8eec6614def0fbef2f6f515a4b368fd36ea397f0d0cbac664
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './nextblock-v16.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V17_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a700000011dc5cf55f2431cf4d408391085423c3e680cb1112eca074e3e7d080a791caf7b90100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f90010304000000010001df0d07adebb29d46f9aca11cc8ae9cd4d9c37833f7ee1ae5d04a71f73d1201f2a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c89201015c6343b065b665acd2ed116ca4c9a2135e6b28d8a01f8af270eb320efb5b170d79b02d157f1ac5f64adce9790057f67effb1ffebe59e4de1504efd3025728b07';
export const MANIFEST_V17 = decodeManifest(fromHex(MANIFEST_V17_HEX));
export const GAME_ID_V17 = gameIdOf(MANIFEST_V17);
const HOSTED = new URL('../hosted-v17/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 16's registration under version 17's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V17, gameId: GAME_ID_V17, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
