# DMEvia — two website video production briefs

These are production-ready Gemini prompts for the two outstanding website videos. Keep the clips as separate 16:9 landscape assets. Use the current DMEvia warm visual identity rather than the older navy/teal creative direction.

## 1. Supplier Directory — nationwide supplier network

**Target output:** 15 seconds, 16:9 landscape, 1080p, no voiceover, polished instrumental soundtrack. Export as `assets/supplier-directory-network.mp4`.

**Gemini prompt**

Create a premium, cinematic 15-second 16:9 brand film for DMEvia's US-wide Durable Medical Equipment (DME) Supplier Directory. This is a polished B2B healthcare technology campaign, not a generic stock montage. Use realistic US DME showrooms, accessible mobility products, respiratory equipment, professional supplier teams and a subtle nationwide network visual. Keep all people natural and credible. Do not show patient PHI, identifiable patient records, invented company logos, or fabricated medical claims.

Visual direction: warm ivory, burnt orange, burgundy, charcoal and restrained amber highlights; sophisticated lighting; realistic materials; smooth camera movement; shallow depth of field; elegant transitions; premium editorial composition. Keep the DMEvia brand treatment consistent and avoid dominant blue, cyan or teal.

Tell this story in four connected scenes with clean, perfectly spelled, large on-screen typography:
1. 0–3 seconds — A beautiful, modern DME showroom with quality mobility, respiratory and home-care equipment. Text: “Quality DME products. Dedicated suppliers.”
2. 3–6 seconds — A healthcare professional or caregiver looking through a fragmented, confusing supplier search experience; transition from uncertainty to clarity. Text: “But finding the right supplier shouldn't be difficult.”
3. 6–11 seconds — A refined digital map of the United States resolves into a connected supplier network. Show a clean ZIP-code search and equipment-category discovery interface as visual concepts, without tiny illegible UI text. Text: “Discover DME suppliers by ZIP code, product and service.”
4. 11–15 seconds — Confident nationwide network reveal, warm DMEvia brand mark and a clean final frame. Text: “YOUR DME BUSINESS DESERVES TO BE DISCOVERED.” followed by “Explore DMEvia.com”.

Use restrained, uplifting corporate instrumental music only. No narration, no extra captions, no watermarks, no misspelled text. Preserve generous safe margins so the typography remains readable on desktop and mobile crops. End on a stable brand frame for at least one second.

## 2. Learning Hub — immersive learning and knowledge

**Target output:** 15 seconds, 16:9 landscape, 1080p, atmospheric instrumental soundtrack, no voiceover. Export as `assets/learning-hub-knowledge.mp4`.

**Gemini prompt**

Create a premium, immersive 15-second 16:9 teaser film for the upcoming DMEvia Learning Hub, a professional education destination for the US DMEPOS industry. The campaign idea is “Knowledge That Moves the DME Industry Forward.” This is a coming-soon teaser, not an announcement that the Hub is already publicly launched. Do not show patient data, real customer information, fake accreditation, invented certificates, or claims of official government endorsement.

Use a cinematic, intelligent visual language: a modern healthcare learning environment, elegant digital knowledge interfaces, realistic DME equipment, professional learning materials, subtle data visualisation and a sense of progress. The current DMEvia brand palette is warm ivory, burnt orange, burgundy, charcoal and restrained amber. Avoid dominant blue, cyan or teal. Use refined lighting, rich contrast, smooth camera movement, premium depth and sophisticated transitions. Do not use a four-panel collage: each scene must fill the frame and transition sequentially into the next.

Build four scenes:
1. 0–3 seconds — Establish the changing DMEPOS industry: a professional workspace with equipment, policy documents and digital signals of change. Text: “The DME Industry Is Changing. Keep Learning.”
2. 3–7 seconds — Move through immersive learning subjects: Medicare and CMS guidance, documentation, coding, payer policies and operational best practices. Present each as a clean, legible visual cue, not a wall of tiny text.
3. 7–11 seconds — Reveal a sophisticated learning environment: course pathways, lesson modules, knowledge checks and progress indicators appearing as elegant interface elements. Text: “Knowledge That Moves the DME Industry Forward.”
4. 11–15 seconds — Pull back to a warm DMEvia Learning Hub brand reveal. Text: “DMEvia Learning Hub” and a prominent, unmistakable “COMING SOON”.

Use an inspiring but understated instrumental soundtrack, with a gentle build and a confident finish. No voiceover. No extra copy, no fabricated course titles, no fake accreditation seals, no watermarks and no misspelled text. Keep typography large and within safe margins for responsive display. Hold the “COMING SOON” end frame clearly.

## Website integration targets

- Supplier Directory clip: `dme-suppliers.html`, in the public hero area, using `assets/supplier-directory-network.mp4`.
- Learning Hub clip: `learning-hub.html`, as a coming-soon/introductory media section before the authenticated course area, using `assets/learning-hub-knowledge.mp4`. Keep the existing subscription gate and course access logic unchanged.

## Production and verification checklist

1. Generate each clip separately in Gemini using the prompt above. Do not use a storyboard collage as the final video.
2. Inspect text spelling, logo fidelity, scene continuity, audio and final frame.
3. Export MP4 (H.264 video, AAC audio), 16:9, 1080p. Keep each file reasonably compressed for web playback.
4. Add the files to the two paths above.
5. Integrate responsive, muted, autoplay, loop, playsinline video with a poster/fallback and accessible text. Respect reduced-motion preferences and do not autoplay audio.
6. Verify both live pages at desktop and mobile widths, check network responses, video playback and browser console errors.
7. Keep “COMING SOON” on the Learning Hub teaser until the product is formally launched.
