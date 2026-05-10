/** Safe access when running outside Vite transform (e.g. tsx prerender). */
export function readViteEnv(): ImportMetaEnv {
  try {
    const env = (
      import.meta as unknown as { env?: Partial<ImportMetaEnv> | undefined }
    ).env;
    if (env && typeof env === 'object') return env as ImportMetaEnv;
  } catch {
    /* noop */
  }
  return {
    MODE: 'production',
    DEV: false,
    PROD: true,
    SSR: false,
  } as ImportMetaEnv;
}
