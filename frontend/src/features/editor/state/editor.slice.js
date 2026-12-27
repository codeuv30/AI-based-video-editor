import { createSlice } from "@reduxjs/toolkit";

export const editorSlice = createSlice({
  name: "editor",
  initialState: {
    id: null,
    name: null,
    fps: null,
    duration: null,
    assets: {},
    tracks: [
      {
        id: "video-1",
        type: "video",
        clips: [],
      },
      {
        id: "video-2",
        type: "video",
        clips: [],
      },
      {
        id: "audio-1",
        type: "audio",
        clips: [],
      },
      {
        id: "text-1",
        type: "text",
        clips: [],
      },
      {
        id: "graphics-1",
        type: "graphics",
        clips: [],
      },
    ],

    currentTime: 0,
    selectedClipId: null,
    selectedTrackId: null,
    isPlaying: false,
    zoom: 1,
  },
  reducers: {},
});
 