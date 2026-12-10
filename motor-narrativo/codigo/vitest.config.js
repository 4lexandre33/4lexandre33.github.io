import { defineConfig } from 'vitest/config';
export default defineConfig({
  test: {
    environmentOptions: { jsdom: { url: 'https://archiveofourown.org/works/123/chapters/456' } },
  },
});
