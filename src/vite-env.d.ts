/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORM_EMBED_URL?: string;
  readonly VITE_YOUTUBE_VIDEO_IDS?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
