declare global {
  interface Window {
    SGI_API_URL?: string;
  }
}
export const API_URL = (window.SGI_API_URL ?? 'http://localhost:8080').replace(/\/$/, '');
