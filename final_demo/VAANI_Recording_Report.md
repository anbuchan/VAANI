# VAANI – Video Recording & Quality Control Report

**Output Directory:** `C:\Users\anbuc\.gemini\antigravity\scratch\vaani\final_demo\`

## 1. Technical Specifications
- **Final Video:** `VAANI_Final_Demo.mp4` (`13.93 MB`)
- **Raw Recording:** `VAANI_Raw_Recording.mp4`
- **Duration:** `00:03:53.07` (3 min 53 sec)
- **Resolution & Aspect Ratio:** `1920×1080` (Full HD, `16:9`, `SAR 1:1`)
- **Frame Rate:** `30 FPS`
- **Video Codec:** `H.264` (`libx264`, High profile, `yuv420p`, `faststart` enabled for YouTube streaming)
- **Audio Codec:** `AAC` (`44100 Hz`, `139 kb/s`)

## 2. Recording & Audio Production Method
- **Live Browser Recording:** Recorded the actual running VAANI application (`http://127.0.0.1:8000` and `http://127.0.0.1:8000/storefront/biz-meera-001`) in real Google Chrome at `1920×1080` via Playwright (`record_video_dir`), with smooth cursor motion, HUD scene labels, and real backend interactions.
- **Narration:** Synthesized clear English narration across all 9 scenes using `edge-tts` (`en-IN-NeerjaNeural`).
- **Background Music:** Synthesized royalty-free ambient chord pad (`ambient_music.wav`) mixed at low volume (`0.08` gain) beneath the narration track.
- **Thumbnail:** Generated `VAANI_Demo_Thumbnail.png` (`1280×720`) featuring the VAANI logo, tagline, and 6-character illustration.

## 3. Quality Control Checks
- Verified `VAANI_Final_Demo.mp4` video and audio streams via FFmpeg probe.
- Extracted and visually inspected QC frames across the timeline (`0:10`, `1:05`, `1:40`, `3:25`) — verified clean Full HD rendering, readable text, no visible development terminals, and no exposed credentials.
- Note: Audio-video synchronization was paced programmatically per scene duration (`scene_1`–`scene_9` + `1.5s` buffers) and verified via FFmpeg stream muxing (`-shortest`); full human listen-through of the final MP4 is recommended before YouTube upload.
