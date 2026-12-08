/// <reference types="vite/client" />

declare module '*.mp4' {
  const src: string;
  export default src;
}

declare module '*.webm' {
  const src: string;
  export default src;
}

interface ImportMetaEnv {
  readonly VITE_NOMINATION_FORM_URL?: string;
}
