// GENERATED for bitcoin-arena kanban #6074 by tools/manifest-v40/plugin-module.mjs from the combined manifest - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 16 (protocol 40): version 15 with the hosted client the tree builds,
// its developer the release key set 2 of 3, signed by key 7ef3d6e6 - RELEASE KEY 2 ALONE: TESTNET ONLY (kanban #5124); the same developer as version 15, so no handover.
// game_id dc5cf55f2431cf4d408391085423c3e680cb1112eca074e3e7d080a791caf7b9
import { readFileSync } from 'node:fs';
import { GAME as PREV } from './nextblock-v15.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';
export const MANIFEST_V16_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a7000000101856b5da49acd0ac3833e8fa0c28e8f5034cd7cb42761248cfc0d47d97397a630100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f90010304000000010001acfd94601ad722a2ff5ece70fb5b0ad1629a321c6ee1cd472e7ac98cc47d5925a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920101c4bf325681f60dce28961748d249ecbaede397626362646743e220cf4b3f5e0ae226e57c9dbd00abfb6a731b9b9557ff6a8a073e34a18646ea5c2dee5d2f210f';
export const MANIFEST_V16 = decodeManifest(fromHex(MANIFEST_V16_HEX));
export const GAME_ID_V16 = gameIdOf(MANIFEST_V16);
const HOSTED = new URL('../hosted-v16/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 15's registration under version 16's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...PREV, manifest: MANIFEST_V16, gameId: GAME_ID_V16, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
