// GENERATED for bitcoin-arena kanban #3896 from tools/manifest-v40/signed/nextblock-v11-6e5cd0f990611498.manifest.hex - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 11 (protocol 40): version 10 with the hosted client of the page rebuilt at bitcoin-arena 90d07514a (#4501, #4495),
// its developer the release key set 2 of 3 (ruling 12109), signed by keys 7ef3d6e6 and ce8d1ee7; the same developer as version 10, so no handover.
// game_id d5ba55920a82ddf45bc83d9e5ce43671b48d9da33e2df5f166f5f531642e7db2
// Its hosted client: the package in ../hosted-v11 (bitcoin-arena tools/hosted-nextblock/client.mjs), whose client.html the manifest names.
import { readFileSync } from 'node:fs';
import { GAME as V10 } from './nextblock-v10.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';

export const MANIFEST_V11_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a70000000be10f9f8e8f1ec55ce1c3d360dd43ad32f88ac3197ce710d268f42a43f3eb002a0100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f900103040000000100015ed1962df939a60fcfb97403e569ef3c54de73fed02f1c3fdefba52af21ba3d8a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920201e2d987aed77b935b5a6a3edffa51ab91bef8ff9b29670401261fca23c2d1fe6877a5adb25f2b33f4a186dece63a842babae60a46b12fafcdbfc50a8932b1ad0b02e0af5d0f4d9858f5dc87d16b2046aca2bff5ec5a1e6a33ec73734e763d4bbff0fd2abaef67ea6f2c8dc56fef739ebf126817a3ce50db26da7bddc45a01fe900d';
export const MANIFEST_V11 = decodeManifest(fromHex(MANIFEST_V11_HEX));
export const GAME_ID_V11 = gameIdOf(MANIFEST_V11);
const HOSTED = new URL('../hosted-v11/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 10's registration (its cores marked for the version-40 rules) under version 11's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...V10, manifest: MANIFEST_V11, gameId: GAME_ID_V11, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
