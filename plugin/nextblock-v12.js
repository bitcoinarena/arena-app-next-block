// GENERATED for bitcoin-arena kanban #4708 from tools/manifest-v40 parts-nb12/nextblock-v12-5823f1b633191622.manifest.hex - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 12 (protocol 40): version 11 with the hosted client f39a0b9d (one bond provider per seat, kanban #4708),
// its developer the release key set 2 of 3, signed by keys 7ef3d6e6 and ce8d1ee7; the same developer as version 11, so no handover.
// game_id cc05d3d397ac63ed4b958cfac3623354e797ba7144d8541dc0d03f3df200ab4a
// Its hosted client: the package in ../hosted-v12 (bitcoin-arena tools/hosted-nextblock/client.mjs), whose client.html the manifest names.
import { readFileSync } from 'node:fs';
import { GAME as V11 } from './nextblock-v11.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';

export const MANIFEST_V12_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a70000000cd5ba55920a82ddf45bc83d9e5ce43671b48d9da33e2df5f166f5f531642e7db20100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f90010304000000010001f39a0b9de8445dda268d465d5a6a3327070e3e3fb7d82ce7a7d87d9c546d28a1a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920201aae2f79ad3a81c725aef9510445174e84f5ddccd894dfc10f190ae737b7b0074ced8e9e2aeb73b410b840bbe25ba4bd90e403c54f20f613102756d16f42b6a0b02630d0d8d03969d14582b2fa25201b1d500449cf44672c74f7d24f4eeecf1c4b4a026e359641f772fdf18151b39efce95bc4e7f68f907d4e7385d15c5cfd8400c';
export const MANIFEST_V12 = decodeManifest(fromHex(MANIFEST_V12_HEX));
export const GAME_ID_V12 = gameIdOf(MANIFEST_V12);
const HOSTED = new URL('../hosted-v12/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 11's registration under version 12's manifest, with its hosted client. */
export const GAME = Object.freeze({ ...V11, manifest: MANIFEST_V12, gameId: GAME_ID_V12, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
