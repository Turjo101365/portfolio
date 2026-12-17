/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Web3Forms access key for the contact form; overrides the key built into ContactForm.tsx. */
  readonly VITE_WEB3FORMS_KEY?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
