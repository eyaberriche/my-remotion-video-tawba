export type HotelCutaway = {
  fromSeconds: number;
  durationSeconds: number;
  hotelClipStartSeconds?: number;
};

// Fill this in with the moments (in seconds, measured in the FINAL video
// timeline) where the talking-head footage should cut away to hotel B-roll
// while the voiceover keeps playing. Example: talking about hotels between
// 0:12 and 0:19 -> { fromSeconds: 12, durationSeconds: 7 }
// Placeholder timing: I don't have a transcript of script.mp4, so these are
// a reasonable default rhythm (talk -> cutaway -> talk), not synced to the
// actual moment hotels are mentioned. Tell me the real timestamp(s) and I'll
// move these to match.
export const HOTEL_CUTAWAYS: HotelCutaway[] = [
  { fromSeconds: 4, durationSeconds: 3, hotelClipStartSeconds: 0 }, // Kaaba hook shot
  { fromSeconds: 14, durationSeconds: 4, hotelClipStartSeconds: 14 }, // hotel lobby
  { fromSeconds: 24, durationSeconds: 4, hotelClipStartSeconds: 44 }, // hotel room
];
