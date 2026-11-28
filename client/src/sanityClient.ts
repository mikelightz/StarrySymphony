import { createClient } from '@sanity/client'

export const client = createClient({
    projectId: 'vhxa45zf',
    dataset: 'production',
    useCdn: false, // set to false if you want instant updates without caching
    apiVersion: '2024-03-01',
})