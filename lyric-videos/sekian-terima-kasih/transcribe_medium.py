#!/usr/bin/env python3
# Retry transkripsi medium via rute raw-numpy.
# ALASAN: transcribe_lyrics.py (skill) gagal di venv ini — faster-whisper
# decode_audio() memanggil av.open(..., metadata_errors=...) tapi `av` yang
# terinstall tidak menerima kwarg itu (TypeError). Rute yang TERBUKTI di venv
# ini (dipakai transkrip Al-Fatih + tiny lagu ini): stdlib wave -> numpy array
# -> model.transcribe(array). Sama persis dengan logika script skill (medium,
# int8 CPU, word_timestamps, beam_size 5, clamp kata 1-3 huruf > 0,50 dtk).
import json
import wave

import numpy as np
from faster_whisper import WhisperModel

WAV_16K = "/tmp/lyric-song-16k.wav"  # mono 16 kHz, dari mp3 Avres
OUT = "/home/hatch/workspace/lyric-rangga/assets/word_timings.json"

w = wave.open(WAV_16K)
n = w.getnframes()
audio = np.frombuffer(w.readframes(n), dtype=np.int16).astype(np.float32) / 32768.0
print("samples:", len(audio), "dur_s:", round(len(audio) / 16000, 2))

m = WhisperModel("medium", device="cpu", compute_type="int8")
segs, info = m.transcribe(
    audio, language="id", word_timestamps=True, beam_size=5, vad_filter=False
)
print("lang", info.language, round(info.language_probability, 2))

all_words = []
for s in segs:
    print(f"[{s.start:6.2f}-{s.end:6.2f}] {s.text}")
    parts = []
    for idx, wd in enumerate(s.words):
        word = wd.word.strip()
        t0, t1 = float(wd.start), float(wd.end)
        clamped = False
        if idx == 0 and len(word) <= 3 and (t1 - t0) > 0.50:
            t0 = round(max(t0, t1 - 0.35), 2)
            clamped = True
        flag = "*" if clamped else ""
        parts.append(f"{word}@{t0:.2f}-{t1:.2f}{flag}")
        all_words.append(
            {"word": word, "t0": round(t0, 2), "t1": round(t1, 2), "clamped": clamped}
        )
    print("   ", " ".join(parts))

with open(OUT, "w", encoding="utf-8") as f:
    json.dump({"language": info.language, "words": all_words}, f, indent=2, ensure_ascii=False)
print(f"Saved {len(all_words)} word timings -> {OUT}")
