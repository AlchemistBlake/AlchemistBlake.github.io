// sovereign-audio-bus-967.js - shared 96.7 Hz BiquadFilter + AudioWorklet procedural synthesis bus.
// Reference module for the root portfolio hub and the playable titles (Aethelgard, Super Crab, Vespera).
// Chain: 72 Hz rumble high-pass -> 96.7 Hz anchor -> 210 Hz warmth -> 2850 Hz presence -> 7500 Hz air -> limiter -> master.
// Zero-overhead contract: loading this file allocates nothing audible. No AudioContext is created until a title calls
// SovereignAudioBus967.create() from a user gesture. The root hub has no interactive audio, so it does not load this file.
// sig: BWA_15.2003075_SOV_96.7HZ_SHA-BEWA_69912070  (c) 2026 Blake Wayne Allcorn. All rights reserved.
(function (root) {
  'use strict';
  var SPEC = Object.freeze({
    highpass: Object.freeze({ type: 'highpass', frequency: 72.0, Q: 0.707 }),
    anchor: Object.freeze({ type: 'peaking', frequency: 96.7, Q: 1.2, gain: 2.0 }),
    warmth: Object.freeze({ type: 'peaking', frequency: 210.0, Q: 0.9, gain: 1.2 }),
    presence: Object.freeze({ type: 'peaking', frequency: 2850.0, Q: 1.1, gain: 1.5 }),
    air: Object.freeze({ type: 'highshelf', frequency: 7500.0, gain: 1.0 }),
    limiter: Object.freeze({ threshold: -6, knee: 6, ratio: 12, attack: 0.003, release: 0.12 }),
    master: 1.0
  });
  var ORDER = ['highpass', 'anchor', 'warmth', 'presence', 'air'];

  // AudioWorklet limiter processor source (peak limiter, -1 dBFS ceiling, 1.5 ms attack, 80 ms release).
  // Used only when the native DynamicsCompressor path is unavailable or the caller asks for the worklet limiter.
  var WORKLET_SRC = [
    "class SovereignLimiter967 extends AudioWorkletProcessor {",
    "  constructor() { super(); this.env = 1; this.ceil = 0.891; this.a = Math.exp(-1 / (sampleRate * 0.0015)); this.r = Math.exp(-1 / (sampleRate * 0.08)); }",
    "  process(inputs, outputs) {",
    "    var inp = inputs[0], out = outputs[0]; if (!out || !out.length) return true;",
    "    var n = out[0].length;",
    "    for (var i = 0; i < n; i++) {",
    "      var peak = 0; for (var ch = 0; ch < inp.length; ch++) { var v = Math.abs(inp[ch][i] || 0); if (v > peak) peak = v; }",
    "      var target = peak > this.ceil ? this.ceil / peak : 1;",
    "      this.env = target < this.env ? this.a * this.env + (1 - this.a) * target : this.r * this.env + (1 - this.r) * target;",
    "      for (var c = 0; c < out.length; c++) out[c][i] = (inp[c] ? inp[c][i] : (inp[0] ? inp[0][i] : 0)) * this.env;",
    "    }",
    "    return true;",
    "  }",
    "}",
    "registerProcessor('sovereign-limiter-967', SovereignLimiter967);"
  ].join('\n');

  function biquad(ctx, s) {
    var f = ctx.createBiquadFilter();
    f.type = s.type; f.frequency.value = s.frequency;
    if (s.Q != null) f.Q.value = s.Q;
    if (s.gain != null) f.gain.value = s.gain;
    return f;
  }

  function buildNative(ctx) {
    var nodes = {}, prev = null;
    for (var i = 0; i < ORDER.length; i++) { var n = biquad(ctx, SPEC[ORDER[i]]); nodes[ORDER[i]] = n; if (prev) prev.connect(n); prev = n; }
    var lim = ctx.createDynamicsCompressor(), L = SPEC.limiter;
    lim.threshold.value = L.threshold; lim.knee.value = L.knee; lim.ratio.value = L.ratio; lim.attack.value = L.attack; lim.release.value = L.release;
    var master = ctx.createGain(); master.gain.value = SPEC.master;
    prev.connect(lim); lim.connect(master); master.connect(ctx.destination);
    nodes.limiter = lim; nodes.master = master;
    return { input: nodes.highpass, nodes: nodes, limiterKind: 'dynamics-compressor' };
  }

  // create(ctx, { worklet: true }) -> Promise<bus>. Falls back to the native chain on any failure.
  function create(ctx, opts) {
    opts = opts || {};
    var native = buildNative(ctx);
    var bus = { ctx: ctx, input: native.input, nodes: native.nodes, limiterKind: native.limiterKind, spec: SPEC };
    if (!opts.worklet || !ctx.audioWorklet || typeof AudioWorkletNode !== 'function' || typeof Blob !== 'function' || !root.URL || !URL.createObjectURL) return Promise.resolve(bus);
    var url = URL.createObjectURL(new Blob([WORKLET_SRC], { type: 'text/javascript' }));
    return ctx.audioWorklet.addModule(url).then(function () {
      URL.revokeObjectURL(url);
      var wl = new AudioWorkletNode(ctx, 'sovereign-limiter-967');
      native.nodes.air.disconnect();
      native.nodes.limiter.disconnect();
      native.nodes.air.connect(wl); wl.connect(native.nodes.master);
      bus.nodes.workletLimiter = wl; bus.limiterKind = 'audioworklet';
      return bus;
    }, function () { URL.revokeObjectURL(url); return bus; });
  }

  // Procedural one-shot voice routed into the bus: osc(bus, { type, freq, freqEnd, dur, gain, attack }).
  function osc(bus, o) {
    var ctx = bus.ctx, t = ctx.currentTime, dur = o.dur || 0.12;
    var s = ctx.createOscillator(), g = ctx.createGain();
    s.type = o.type || 'sine'; s.frequency.setValueAtTime(o.freq || 440, t);
    if (o.freqEnd) s.frequency.exponentialRampToValueAtTime(o.freqEnd, t + dur);
    var peak = o.gain == null ? 0.2 : o.gain;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + (o.attack || 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(g); g.connect(bus.input); s.start(t); s.stop(t + dur + 0.02);
    s.onended = function () { s.disconnect(); g.disconnect(); };
    return s;
  }

  root.SovereignAudioBus967 = Object.freeze({ version: '1.0.0', spec: SPEC, create: create, osc: osc, workletSource: WORKLET_SRC });
})(typeof window !== 'undefined' ? window : globalThis);
