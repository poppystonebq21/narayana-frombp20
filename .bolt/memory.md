# Project memory

## Product intent & audience

- Therapy/rehabilitation clinic site (pediatric gait/balance training visible in video content).
- Homepage sections: video testimonials + "Therapy in Action"; dedicated Testimonials page; Services page shares therapy videos.
- Audience includes patients and families; content avoids patient names unless consent is confirmed.

## Brand personality & voice

- Warm, patient-focused, professional; section copy written from observed video content ("Hear it from our patients", "Therapy in Action").

## Visual design & UX direction

- Theme uses dark teal accent bands for video sections.
- Testimonials: vertical phone-style video cards with play button, short title, one video plays at a time with sound and native controls; links to written reviews.
- Therapy in Action: 3 clips framed as Step 1–3 progression (foot & ankle control → balance training → confident walking); autoplay muted loop on scroll into view, tap to pause.
- Mobile: both video rows swipe horizontally.

## Decisions, constraints & rationale

- Videos are vertical phone-style; therapy clips are silent, hence muted autoplay.
- Renamed and compressed videos (~29MB → ~13MB) with poster/preview images; originals removed.
- Content lives in `public/videos/testimonial-videos` and `public/videos/therapy-videos`.
- Framework: vite-react.

## Open questions & assumptions

- Video titles and Step 1–3 ordering inferred from clip content — user should confirm wording.
- Whether patients may be named (consent unknown); currently no names used.