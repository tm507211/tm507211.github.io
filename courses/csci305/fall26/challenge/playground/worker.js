// Runs the Bridger interpreter (bridger.wasm) off the page's main thread, so a
// long or looping program never freezes the page; the page stops one by
// terminating this worker.
//
// Messages in:  { src: string, input: string }
// Messages out: { ok, output, error, steps, ms }  or  { fatal: string }

let exports = null;

async function load() {
  // Compile from bytes rather than instantiateStreaming: streaming requires the
  // server to send Content-Type: application/wasm, which some hosts don't.
  const response = await fetch("bridger.wasm");
  if (!response.ok) throw new Error(`bridger.wasm: HTTP ${response.status}`);
  const bytes = await response.arrayBuffer();
  const { instance } = await WebAssembly.instantiate(bytes, {});
  exports = instance.exports;
}

const ready = load();
const enc = new TextEncoder();
const dec = new TextDecoder();

function put(s) {
  const bytes = enc.encode(s);
  const ptr = exports.alloc(bytes.length);
  new Uint8Array(exports.memory.buffer, ptr, bytes.length).set(bytes);
  return [ptr, bytes.length];
}

self.onmessage = async ({ data }) => {
  try {
    await ready;
  } catch (e) {
    self.postMessage({ fatal: `The interpreter could not be loaded: ${e.message}` });
    return;
  }
  const started = performance.now();
  const [sp, sl] = put(data.src);
  const [ip, il] = put(data.input);
  try {
    const at = exports.run(sp, sl, ip, il);
    const json = dec.decode(new Uint8Array(exports.memory.buffer, at, exports.result_len()));
    exports.dealloc(sp, sl);
    exports.dealloc(ip, il);
    self.postMessage({ ...JSON.parse(json), ms: performance.now() - started });
  } catch (e) {
    // A trap leaves the module's memory in an unknown state: load a fresh copy
    // for the next run.
    const deep = e instanceof RangeError;
    self.postMessage({
      ok: false,
      output: "",
      steps: null,
      ms: performance.now() - started,
      error: deep
        ? "The program recursed deeper than a web browser allows (about 400 nested " +
          "calls).\nThe command-line interpreter allows 100,000; run it there, or use a " +
          "smaller input here."
        : `The interpreter stopped unexpectedly: ${e.message}`,
    });
    exports = null;
    await load();
  }
};
