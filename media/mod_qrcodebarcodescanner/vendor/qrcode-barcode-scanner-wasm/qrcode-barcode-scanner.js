/* @ts-self-types="./qrcode-barcode-scanner.d.ts" */

/**
 * The readers compiled into this module: its report `versions`, decode
 * `engines` and the `symbologies` they can return (spec/01-report.md
 * § Capabilities). Says which readers are included, not that an image
 * will decode.
 * @returns {any}
 */
export function capabilities() {
    let cut;
    const stackAtStart = wasm.__wbindgen_add_to_stack_pointer(0);
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16) >>> 0;
        wasm.capabilities(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        if (r2) {
            throw takeFromExternrefTable0(r1);
        }
        return takeFromExternrefTable0(r0);
    } catch (error) {
        cut = error;
        throw error;
    } finally {
        if (wasm.__wbindgen_add_to_stack_pointer(16) !== stackAtStart
            || cut instanceof WebAssembly.RuntimeError) startAgain(cut);
    }
}

/**
 * Scan a raw RGBA8 frame (`ImageData.data`, width, height). Defaults to the
 * `frame` profile (decode-only, tight budget) — pass another to override.
 * `budget_ms` overrides the profile's wall-clock budget, in the same
 * domain as [`scan_image`]'s. The arguments after it are [`scan_image`]'s
 * other options with the same domains and errors, appended so that a
 * positional call written for the earlier five arguments keeps its
 * meaning: `max_dimension`, `max_pixels`, `score_skip_axes`,
 * `score_skip_checks`, `alpha_background` (transparent pixels of the
 * frame flatten over it before luma), `alpha_palette`, `score_preset`,
 * `formats`, `retail`.
 * @param {Uint8Array | number[]} data
 * @param {number} width
 * @param {number} height
 * @param {string | null} [profile]
 * @param {number | null} [budget_ms]
 * @param {number | null} [max_dimension]
 * @param {number | null} [max_pixels]
 * @param {string[] | null} [score_skip_axes]
 * @param {string[] | null} [score_skip_checks]
 * @param {string | null} [alpha_background]
 * @param {string[] | null} [alpha_palette]
 * @param {string | null} [score_preset]
 * @param {string[] | null} [formats]
 * @param {string | null} [retail]
 * @returns {any}
 */
export function scan_frame(data, width, height, profile, budget_ms, max_dimension, max_pixels, score_skip_axes, score_skip_checks, alpha_background, alpha_palette, score_preset, formats, retail) {
    let cut;
    const stackAtStart = wasm.__wbindgen_add_to_stack_pointer(0);
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16) >>> 0;
        const val10 = +width;
        const val11 = +height;
        const val12 = +(isLikeNone(budget_ms) ? 0 : budget_ms);
        const val13 = +(isLikeNone(max_dimension) ? 0 : max_dimension);
        const val14 = +(isLikeNone(max_pixels) ? 0 : max_pixels);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7, ptr8, len8;
        try {
            ptr0 = passArray8ToWasm0(data, wasm.__wbindgen_export);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(profile) ? 0 : passStringToWasm0(profile, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(score_skip_axes) ? 0 : passArrayJsValueToWasm0(score_skip_axes, wasm.__wbindgen_export);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(score_skip_checks) ? 0 : passArrayJsValueToWasm0(score_skip_checks, wasm.__wbindgen_export);
            len3 = WASM_VECTOR_LEN;
            ptr4 = isLikeNone(alpha_background) ? 0 : passStringToWasm0(alpha_background, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len4 = WASM_VECTOR_LEN;
            ptr5 = isLikeNone(alpha_palette) ? 0 : passArrayJsValueToWasm0(alpha_palette, wasm.__wbindgen_export);
            len5 = WASM_VECTOR_LEN;
            ptr6 = isLikeNone(score_preset) ? 0 : passStringToWasm0(score_preset, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len6 = WASM_VECTOR_LEN;
            ptr7 = isLikeNone(formats) ? 0 : passArrayJsValueToWasm0(formats, wasm.__wbindgen_export);
            len7 = WASM_VECTOR_LEN;
            ptr8 = isLikeNone(retail) ? 0 : passStringToWasm0(retail, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len8 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr8) { wasm.__wbindgen_export3(ptr8, len8 * 1, 1); }
            if (ptr7) { wasm.__wbindgen_export6(ptr7, len7); wasm.__wbindgen_export3(ptr7, len7 * 4, 4); }
            if (ptr6) { wasm.__wbindgen_export3(ptr6, len6 * 1, 1); }
            if (ptr5) { wasm.__wbindgen_export6(ptr5, len5); wasm.__wbindgen_export3(ptr5, len5 * 4, 4); }
            if (ptr4) { wasm.__wbindgen_export3(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_export6(ptr3, len3); wasm.__wbindgen_export3(ptr3, len3 * 4, 4); }
            if (ptr2) { wasm.__wbindgen_export6(ptr2, len2); wasm.__wbindgen_export3(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_export3(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_export3(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.scan_frame(retptr, ptr0, len0, val10, val11, ptr1, len1, !isLikeNone(budget_ms), val12, !isLikeNone(max_dimension), val13, !isLikeNone(max_pixels), val14, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7, ptr8, len8);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        if (r2) {
            throw takeFromExternrefTable0(r1);
        }
        return takeFromExternrefTable0(r0);
    } catch (error) {
        cut = error;
        throw error;
    } finally {
        if (wasm.__wbindgen_add_to_stack_pointer(16) !== stackAtStart
            || cut instanceof WebAssembly.RuntimeError) startAgain(cut);
    }
}

/**
 * Scan encoded image bytes (PNG/JPEG/WebP/GIF). Profile: full | fast |
 * frame. `max_dimension` / `max_pixels` cap the input (whole numbers from
 * 1; anything else rejects `[QRS-006]`). `budget_ms` overrides the
 * profile's wall-clock budget (the scan runs synchronously on the calling
 * thread — bound it in UI contexts; `0`, a negative, `NaN` or `Infinity` =
 * unbounded, a fraction floors to whole ms, above 4294967295 rejects
 * `[QRS-006]`, unset = the profile default). A report the budget cut
 * says so (`trace.budget_exhausted: true`): a `null` score beside
 * detections then means "not judged", never 0.
 * `score_skip_axes` (wire names, e.g. `["perspective","rotation"]`)
 * excludes axes from scoring: their cells never run and the composite
 * renormalizes engine-side — the generated-preview integration config.
 * `score_skip_checks` (`["uec","iso15415","alpha_envelope"]`) withholds
 * report SECTIONS the host does not display: wire carries null, and the
 * section-driven hints never fire. The UEC margin is still measured and
 * caps the value, so the composite never moves.
 * `alpha_background` (`auto` | `white` | `black` | `none` |
 * `#rrggbb`) picks the background flattened under transparent pixels —
 * `auto` (default) reads the design's own content and retries the
 * opposite on a zero-detection scan; opaque inputs are untouched.
 * `formats` (wire names, e.g. `["qr_code"]`) restricts the scan to the
 * symbologies the host handles: no reader of another symbology runs, and
 * the report says what was looked for (`trace.formats`). Unset or empty =
 * every symbology; an unknown name rejects `[QRS-006]`.
 * `retail` (`off` | `mode1` | `mode2` | `mode3`) selects the GS1 retail
 * transmit mode: `mode1` adds `retail` with each item's GTIN, `mode2` with
 * its richest GS1 data, `mode3` with every symbol under the item's label
 * identification. Unset or `off` = no `retail` key; an unknown name rejects
 * `[QRS-006]`.
 * @param {Uint8Array | number[]} bytes
 * @param {string | null} [profile]
 * @param {number | null} [max_dimension]
 * @param {number | null} [max_pixels]
 * @param {number | null} [budget_ms]
 * @param {string[] | null} [score_skip_axes]
 * @param {string[] | null} [score_skip_checks]
 * @param {string | null} [alpha_background]
 * @param {string[] | null} [alpha_palette]
 * @param {string | null} [score_preset]
 * @param {string[] | null} [formats]
 * @param {string | null} [retail]
 * @returns {any}
 */
export function scan_image(bytes, profile, max_dimension, max_pixels, budget_ms, score_skip_axes, score_skip_checks, alpha_background, alpha_palette, score_preset, formats, retail) {
    let cut;
    const stackAtStart = wasm.__wbindgen_add_to_stack_pointer(0);
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16) >>> 0;
        const val10 = +(isLikeNone(max_dimension) ? 0 : max_dimension);
        const val11 = +(isLikeNone(max_pixels) ? 0 : max_pixels);
        const val12 = +(isLikeNone(budget_ms) ? 0 : budget_ms);
        let ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7, ptr8, len8;
        try {
            ptr0 = passArray8ToWasm0(bytes, wasm.__wbindgen_export);
            len0 = WASM_VECTOR_LEN;
            ptr1 = isLikeNone(profile) ? 0 : passStringToWasm0(profile, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len1 = WASM_VECTOR_LEN;
            ptr2 = isLikeNone(score_skip_axes) ? 0 : passArrayJsValueToWasm0(score_skip_axes, wasm.__wbindgen_export);
            len2 = WASM_VECTOR_LEN;
            ptr3 = isLikeNone(score_skip_checks) ? 0 : passArrayJsValueToWasm0(score_skip_checks, wasm.__wbindgen_export);
            len3 = WASM_VECTOR_LEN;
            ptr4 = isLikeNone(alpha_background) ? 0 : passStringToWasm0(alpha_background, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len4 = WASM_VECTOR_LEN;
            ptr5 = isLikeNone(alpha_palette) ? 0 : passArrayJsValueToWasm0(alpha_palette, wasm.__wbindgen_export);
            len5 = WASM_VECTOR_LEN;
            ptr6 = isLikeNone(score_preset) ? 0 : passStringToWasm0(score_preset, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len6 = WASM_VECTOR_LEN;
            ptr7 = isLikeNone(formats) ? 0 : passArrayJsValueToWasm0(formats, wasm.__wbindgen_export);
            len7 = WASM_VECTOR_LEN;
            ptr8 = isLikeNone(retail) ? 0 : passStringToWasm0(retail, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            len8 = WASM_VECTOR_LEN;
        } catch (e) {
            if (ptr8) { wasm.__wbindgen_export3(ptr8, len8 * 1, 1); }
            if (ptr7) { wasm.__wbindgen_export6(ptr7, len7); wasm.__wbindgen_export3(ptr7, len7 * 4, 4); }
            if (ptr6) { wasm.__wbindgen_export3(ptr6, len6 * 1, 1); }
            if (ptr5) { wasm.__wbindgen_export6(ptr5, len5); wasm.__wbindgen_export3(ptr5, len5 * 4, 4); }
            if (ptr4) { wasm.__wbindgen_export3(ptr4, len4 * 1, 1); }
            if (ptr3) { wasm.__wbindgen_export6(ptr3, len3); wasm.__wbindgen_export3(ptr3, len3 * 4, 4); }
            if (ptr2) { wasm.__wbindgen_export6(ptr2, len2); wasm.__wbindgen_export3(ptr2, len2 * 4, 4); }
            if (ptr1) { wasm.__wbindgen_export3(ptr1, len1 * 1, 1); }
            if (ptr0) { wasm.__wbindgen_export3(ptr0, len0 * 1, 1); }
            throw e;
        }
        wasm.scan_image(retptr, ptr0, len0, ptr1, len1, !isLikeNone(max_dimension), val10, !isLikeNone(max_pixels), val11, !isLikeNone(budget_ms), val12, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, ptr6, len6, ptr7, len7, ptr8, len8);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        if (r2) {
            throw takeFromExternrefTable0(r1);
        }
        return takeFromExternrefTable0(r0);
    } catch (error) {
        cut = error;
        throw error;
    } finally {
        if (wasm.__wbindgen_add_to_stack_pointer(16) !== stackAtStart
            || cut instanceof WebAssembly.RuntimeError) startAgain(cut);
    }
}

/**
 * Crate version (the `versions.scanner` of every report).
 * @returns {string}
 */
export function version() {
    let deferred1_0;
    let deferred1_1;
    let cut;
    const stackAtStart = wasm.__wbindgen_add_to_stack_pointer(0);
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16) >>> 0;
        wasm.version(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } catch (error) {
        cut = error;
        throw error;
    } finally {
        if (wasm.__wbindgen_add_to_stack_pointer(16) !== stackAtStart
            || cut instanceof WebAssembly.RuntimeError) startAgain(cut);
        wasm.__wbindgen_export3(deferred1_0, deferred1_1, 1);
    }
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg_Error_208446807d0d1e30: function(arg0, arg1) {
            const ret = Error(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_String_8564e559799eccda: function(arg0, arg1) {
            const ret = String(arg1);
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(arg0) {
            const ret = arg0 === undefined;
            return ret;
        },
        __wbg___wbindgen_string_get_7ce8eee7fd327545: function(arg0, arg1) {
            const obj = arg1;
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 1, len1, true);
            getDataViewMemory0().setInt32((arg0 >>> 0) + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_4c88d8bf264fd984: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg_new_37eb45aaf5eeb820: function() {
            const ret = new Array();
            return ret;
        },
        __wbg_new_cd4348290afae586: function() {
            const ret = new Object();
            return ret;
        },
        __wbg_now_463ac581d2fc7ea3: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_now_e7c6795a7f81e10f: function(arg0) {
            const ret = arg0.now();
            return ret;
        },
        __wbg_performance_7e4e4494fdc9d07a: function(arg0) {
            const ret = arg0.performance;
            return ret;
        },
        __wbg_set_d2d33b52458e984a: function(arg0, arg1, arg2) {
            arg0[arg1 >>> 0] = arg2;
        },
        __wbg_set_e4b9a833d288759a: function(arg0, arg1, arg2) {
            arg0[arg1] = arg2;
        },
        __wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
            const ret = typeof globalThis === 'undefined' ? undefined : globalThis;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
            const ret = typeof global === 'undefined' ? undefined : global;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_SELF_53bb20457401453d: function() {
            const ret = typeof self === 'undefined' ? undefined : self;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
            const ret = typeof window === 'undefined' ? undefined : window;
            return isLikeNone(ret) ? 0 : addToExternrefTable0(ret);
        },
        __wbindgen_generic_0000000000000001: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return ret;
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return ret;
        },
        __wbindgen_init_externref_table: function() {
            const table = wasm.__wbindgen_externrefs;
            table.set(0, undefined);
            table.set(1024, undefined);
            table.set(1025, null);
            table.set(1026, true);
            table.set(1027, false);
        },
    };
    return {
        __proto__: null,
        "./qrcode-barcode-scanner_bg.js": import0,
    };
}

function addToExternrefTable0(obj) {
    const idx = wasm.__wbindgen_export4();
    wasm.__wbindgen_externrefs.set(idx, obj);
    return idx;
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return decodeText(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function isLikeNone(x) {
    return x === undefined || x === null;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passArrayJsValueToWasm0(array, malloc) {
    const ptr = malloc(array.length * 4, 4) >>> 0;
    for (let i = 0; i < array.length; i++) {
        const add = addToExternrefTable0(array[i]);
        getDataViewMemory0().setUint32(ptr + 4 * i, add, true);
    }
    WASM_VECTOR_LEN = array.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeFromExternrefTable0(idx) {
    const value = wasm.__wbindgen_externrefs.get(idx);
    wasm.__wbindgen_export5(idx);
    return value;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(bytes) {
    numBytesDecoded += bytes.length;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true });
        cachedTextDecoder.decode();
        numBytesDecoded = bytes.length;
    }
    return cachedTextDecoder.decode(bytes);
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

let __wbg_init_promise;
async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;
    if (__wbg_init_promise === undefined) {
        __wbg_init_promise = __wbg_init_once(module_or_path);
        __wbg_init_promise.catch(() => { __wbg_init_promise = undefined; });
    }
    return __wbg_init_promise;
}

async function __wbg_init_once(module_or_path) {

    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('qrcode-barcode-scanner_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };

// Added to the generated file by scripts/wasm-start-again.mjs. The call that just ended was cut: its
// stack and its memory are still taken. The next calls run on a fresh instance of the module that
// is already compiled, so nothing is fetched or compiled again.
function startAgain(error) {
    const module = wasmModule;
    const start = (instance) => { __wbg_finalize_init(instance, module); };
    try {
        // V8 writes the text of a stack trace when it is first read. Until then the error holds
        // the old instance with its memory, for as long as the page keeps the error.
        if (error instanceof Error) String(error.stack);
        start(new WebAssembly.Instance(module, __wbg_get_imports()));
    } catch {
        // Chrome before 115 gives a page's main thread no instance of this size at once, only a
        // moment later. Until then the calls run on the old one.
        WebAssembly.instantiate(module, __wbg_get_imports()).then(start).catch(() => {});
    }
}
