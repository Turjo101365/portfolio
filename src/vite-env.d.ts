/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Where the contact form posts; defaults to FormSubmit's AJAX endpoint for the owner's inbox. */
  readonly VITE_CONTACT_ENDPOINT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
