/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the contact API (server/), e.g. https://turjo-portfolio-api.onrender.com */
  readonly VITE_CONTACT_API?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
