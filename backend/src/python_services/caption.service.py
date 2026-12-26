import os, sys, sysconfig, json

site = sysconfig.get_paths()["purelib"]
for lib in ("cublas", "cudnn"):
    dll_dir = os.path.join(site, "nvidia", lib, "bin")
    if os.path.isdir(dll_dir):
        os.add_dll_directory(dll_dir)
        os.environ["PATH"] = dll_dir + os.pathsep + os.environ["PATH"]

from faster_whisper import WhisperModel

model = WhisperModel("large-v3-turbo", device="cuda", compute_type="int8_float16")
segments, info = model.transcribe(sys.argv[1], word_timestamps=True, vad_filter=True)

result = {
    "language": info.language,
    "segments": [
        {
            "start": s.start,
            "end": s.end,
            "text": s.text.strip(),
            "words": [{"start": w.start, "end": w.end, "word": w.word} for w in s.words],
        }
        for s in segments
    ],
}

print(json.dumps(result))