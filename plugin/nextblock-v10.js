// GENERATED for bitcoin-arena kanban #3896 / #3989 from tools/manifest-v40/signed/nextblock-v10-d6d953df20830431.manifest.hex - do not edit by hand. PUBLIC BYTES ONLY.
// nextblock's GameManifest version 10 (protocol 40): the body of bitcoin-arena tools/manifest-v40.mjs, its developer the release key set 2 of 3
// (ruling 12109), signed by keys 7ef3d6e6 and ce8d1ee7 and handed over by version 9's developer 5b8dee95; a node verifies it and never signs.
// game_id e10f9f8e8f1ec55ce1c3d360dd43ad32f88ac3197ce710d268f42a43f3eb002a
// Its hosted client (§25B, kanban #3980/#3991): the package in ../hosted-v10 (bitcoin-arena tools/hosted-nextblock/client.mjs),
// whose client.html is the one the manifest names; the node hashes every file again at its start.
import { readFileSync } from 'node:fs';
import { GAME as V9 } from './nextblock-v9.js';
import { decodeManifest, gameIdOf } from 'arena-sdk/manifest';
import { fromHex } from 'arena-sdk/hash';

export const MANIFEST_V10_HEX = '1c000100096e657874626c6f636b2688a7e16858e564f310c5ce4d00845bee70d9da0024e168b139541fb97801a70000000a9db73c4e7bc71b2ed191997120a695a62095e4c48429fc7f673513e508bbd5f20100017d1970426bc7146ef2cddcf2d4ad1aa1e53647a9dbef3bc1cfc319aae161fca700022170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293df51759b6bdc6c738e46910816936c84d72d57e33d2cf04816618912557a76a7c2a300000000000015f900103040000000100015be87851e412863c39d33b54c11fb819f979cf06702b45e55798299316fb10a4a5dc55c1ffef31fae9b7450fb687334675089bb33aea54c667e233c9b3c23779070001000b6c617267652d747275636b000b4c6172676520747275636b00000000000001f410dec674eb2f698400bb775c508e727d9c15734a6e7056889d12bb0ebab54d690c000a4e65787420426c6f636b000000000000000000000000000000000000000000000000000000000000000000066172636164650000010d0001010000000000015f90000000000000afc80000afc80000020000000000000000000000000000006403c00e00012170f25079f5652ba0633f4b44032c1c9b4dac094e6df99dd001e74b5586293d000200280f02035fca22462162d1b75cea8cee12684243eac20ddaba11466c6dc392e5b6c7fe957ef3d6e6471b36e771da1e6e29432907ef22e35e422e8bf2893d55cec5c4c78ece8d1ee7c371883e7c2e843f243ee6c648d3952a14f9e1eabf71e8cc5a90c8920201a1a798bfa285fcaf8bd8085e493bfb64b989aec1130bee94710fad5981b0633bb38896254215f49a076a5ffb0b592367d4b3a424586721be9c9b80dd162a77010206120fc2bc30b58837f06940927a209ee13b78dea92d79b0e7b213cab5b102af988eb59e170caf15d9b34f68b7bb71cd196282ff98f81640a90fdbcfaa6d5c0a100100b1324114902642bdeb67b1831d43be559d80bef808d1bb714d990e1f68cc6d9fcf38d75d6d1c0edaf0fdc1091b57e1129fe968efab343d520cc39c5d2736590d';
export const MANIFEST_V10 = decodeManifest(fromHex(MANIFEST_V10_HEX));
export const GAME_ID_V10 = gameIdOf(MANIFEST_V10);
const HOSTED = new URL('../hosted-v10/', import.meta.url);
const hosted = JSON.parse(readFileSync(new URL('hosted.json', HOSTED), 'utf8'));
/** What a launcher loads from this module (ARENA_APPS): version 9's registration under version 10's manifest, with its hosted client. */
// its cores are version 9's, marked to run under the version-40 rules its manifest requires (arena-node plugins.js, kanban #4453): a copy of
// each, since version 9's are handed frozen
const CORES = new Map([...V9.cores].map(([hash, core]) => [hash, { ...core, v40: true }]));
export const GAME = Object.freeze({ ...V9, cores: CORES, manifest: MANIFEST_V10, gameId: GAME_ID_V10, clientUrls: [new URL('client.html', HOSTED).href],
  assets: hosted.assets.map((a) => ({ url: new URL(a.file, HOSTED).href, type: a.type, hash: a.hash })) });
