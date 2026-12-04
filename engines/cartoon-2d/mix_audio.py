#!/usr/bin/env python3
"""
Lemo-Opuscar 3-Layer Procedural Audio Mixer for Cangkir & Kunang-Kunang (12.0s)
- Layer 1: Cozy night garden ambience (soft wind + subtle crickets)
- Layer 2: Material-matched procedural foley synced to exact timeline events
- Layer 3: Original warm kalimba / music-box score with 2 REAL SILENCES (3.55-3.85s & 7.30-7.90s)
"""
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, filtfilt

SR = 48000
DUR = 12.0
N = int(SR * DUR)
rng = np.random.default_rng(2026)

L = np.zeros(N, dtype=np.float64)
R = np.zeros(N, dtype=np.float64)

def add_sig(sig, t_sec, gain=1.0, pan=0.0):
    i0 = int(t_sec * SR)
    if i0 >= N:
        return
    i1 = min(N, i0 + len(sig))
    seg = sig[: i1 - i0] * gain
    gl = np.cos((pan + 1) * np.pi / 4)
    gr = np.sin((pan + 1) * np.pi / 4)
    L[i0:i1] += seg * gl
    R[i0:i1] += seg * gr

def kalimba_note(freq, dur=1.1, vel=0.5):
    t = np.arange(int(SR * dur)) / SR
    # Plucked warm tine: fundamental + soft 2nd/3rd harmonics + woody attack thump
    env = np.exp(-t * 4.2) * (1 - np.exp(-t * 180))
    tone = (
        1.0 * np.sin(2 * np.pi * freq * t)
        + 0.28 * np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 8.0)
        + 0.12 * np.sin(2 * np.pi * freq * 3.01 * t) * np.exp(-t * 14.0)
    )
    click = np.exp(-t * 90) * np.sin(2 * np.pi * 160 * t) * 0.25
    return (tone * env + click) * vel

def bell_chime(freq, dur=1.4, vel=0.45):
    t = np.arange(int(SR * dur)) / SR
    env = np.exp(-t * 2.8) * (1 - np.exp(-t * 240))
    sig = (
        np.sin(2 * np.pi * freq * t)
        + 0.4 * np.sin(2 * np.pi * freq * 2.003 * t) * np.exp(-t * 4.5)
        + 0.18 * np.sin(2 * np.pi * freq * 3.98 * t) * np.exp(-t * 7.5)
    )
    return sig * env * vel

def whoosh(dur=0.45, f0=180, f1=720, vel=0.45):
    n = int(SR * dur)
    t = np.arange(n) / SR
    noise = rng.normal(0, 1, n)
    b, a = butter(3, [f0 / (SR / 2), min(0.95, f1 / (SR / 2))], btype="band")
    w = filtfilt(b, a, noise)
    env = np.sin(np.pi * t / dur) ** 1.6
    return w * env * vel

def soft_thump(dur=0.28, vel=0.65):
    t = np.arange(int(SR * dur)) / SR
    f = 135 * np.exp(-t * 14) + 42
    phase = 2 * np.pi * np.cumsum(f) / SR
    body = np.sin(phase) * np.exp(-t * 11)
    rustle = rng.normal(0, 1, len(t)) * np.exp(-t * 18) * 0.18
    return (body + rustle) * vel

def ceramic_pop(dur=0.14, freq=1480, vel=0.35):
    t = np.arange(int(SR * dur)) / SR
    return np.sin(2 * np.pi * freq * t) * np.exp(-t * 34) * vel

# ── LAYER 1: Night Garden Ambience (gentle breeze + subtle crickets) ──
noise_bed = rng.normal(0, 1, N)
b, a = butter(2, [140 / (SR / 2), 680 / (SR / 2)], btype="band")
breeze = filtfilt(b, a, noise_bed) * 0.032
t_all = np.arange(N) / SR
# Soft rhythmic night cricket pulse
cricket_gate = (np.sin(2 * np.pi * 1.6 * t_all) > 0.35).astype(float)
cricket_chirp = np.sin(2 * np.pi * 4250 * t_all) * (0.5 + 0.5 * np.sin(2 * np.pi * 28 * t_all)) * cricket_gate * 0.009
L += breeze + cricket_chirp * 0.85
R += breeze * 0.92 + cricket_chirp * 1.1

# ── LAYER 3: Original Warm Kalimba Score (with 2 REAL SILENCES!) ──
# Silence #1: 3.55 - 3.88s (anticipation crouch before leap!)
# Silence #2: 7.30 - 7.95s (deflated quiet breath before firefly returns!)
notes = [
    # Shot A: cozy sleepy waltz (F major pentatonic)
    (0.25, 349.23, 1.0, 0.28, -0.2),  # F4
    (0.85, 440.00, 1.0, 0.25,  0.15), # A4
    (1.45, 523.25, 1.1, 0.28,  0.25), # C5 (firefly enters!)
    (2.10, 659.25, 1.0, 0.32, -0.1),  # E5 (delighted!)
    (2.65, 587.33, 0.8, 0.28,  0.2),  # D5
    # (3.55 - 3.88s: REAL SILENCE #1!)
    # Shot B: playful leap
    (3.92, 698.46, 0.9, 0.34,  0.1),  # F5
    (4.35, 783.99, 0.8, 0.30, -0.25), # G5 (firefly dodges!)
    (4.95, 392.00, 0.9, 0.28,  0.0),  # G4 (tumble!)
    # Shot C: gentle descending sigh -> REAL SILENCE #2 (7.30 - 7.95s)
    (6.45, 392.00, 1.0, 0.22, -0.15), # G4
    (6.90, 349.23, 0.7, 0.20,  0.10), # F4
    # Shot C->D: Warm golden resolution chord!
    (8.55, 523.25, 2.2, 0.35, -0.2),  # C5 (firefly lands on rim!)
    (8.85, 659.25, 2.2, 0.32,  0.2),  # E5
    (9.20, 783.99, 2.4, 0.34,  0.0),  # G5
    (9.70, 349.23, 2.4, 0.36, -0.15), # F4 warm root
    (10.10, 440.00, 2.2, 0.32, 0.15), # A4
    (10.50, 523.25, 2.0, 0.34, 0.0),  # C5
    (10.95, 698.46, 1.8, 0.30, 0.1),  # F5 resolve
]
for t0, f, d, v, p in notes:
    add_sig(kalimba_note(f, d, v), t0, 1.0, p)

# ── LAYER 2: Material-Matched Procedural Foley (synced to timeline!) ──
# 1.35s: Firefly enters with sparkle chime
add_sig(bell_chime(1318.5, 1.3, 0.36), 1.35, 1.0, 0.45)
# 2.08s: Delighted '!' pop (ceramic clink)
add_sig(ceramic_pop(0.14, 1580, 0.38), 2.08, 1.0, -0.2)
# 3.92s: Explosive jump whoosh!
add_sig(whoosh(0.42, 220, 980, 0.48), 3.92, 1.0, 0.0)
# 4.25s: Firefly cheeky dodge sparkle
add_sig(bell_chime(1760.0, 0.9, 0.34), 4.25, 1.0, -0.35)
# 4.82s: Soft grass tumble thump + tiny ceramic wobble
add_sig(soft_thump(0.32, 0.72), 4.82, 1.0, 0.1)
add_sig(ceramic_pop(0.12, 920, 0.26), 4.88, 1.0, 0.15)
# 6.55s: Gentle deflated sigh (soft low whoosh)
add_sig(whoosh(0.55, 160, 420, 0.22), 6.55, 1.0, 0.0)
# 8.55s: Firefly lands gently on ceramic rim (crystalline shimmer + ceramic ping!)
add_sig(bell_chime(1567.98, 2.2, 0.42), 8.55, 1.0, -0.15)
add_sig(ceramic_pop(0.16, 2093.0, 0.28), 8.56, 1.0, -0.1)
# 9.75s: Warm heart pop
add_sig(bell_chime(1046.5, 1.6, 0.30), 9.75, 1.0, 0.25)

# Smooth fade-in/out & soft limiter
fade_in = np.linspace(0, 1, int(0.18 * SR))
fade_out = np.linspace(1, 0, int(0.55 * SR))
L[: len(fade_in)] *= fade_in
R[: len(fade_in)] *= fade_in
L[-len(fade_out) :] *= fade_out
R[-len(fade_out) :] *= fade_out

stereo = np.stack([L, R], axis=1)
peak = np.max(np.abs(stereo)) + 1e-6
stereo = np.tanh(stereo / peak * 0.92) * 0.92
wavfile.write("mix.wav", SR, (stereo * 32767).astype(np.int16))
print(f"Saved mix.wav ({DUR}s @ {SR}Hz)")
