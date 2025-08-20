import { createClient } from '@sanity/client';

export const sanity = createClient({
  projectId: '0y4wyugw', // 👈 lo sacas de sanity.io/manage
  dataset: 'production',
  useCdn: true,
  apiVersion: '2023-01-01',
});
