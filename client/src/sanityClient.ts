import { createClient } from '@sanity/client'

const isInIframe = typeof window !== 'undefined' && window.self !== window.top

export const client = createClient({
    projectId: 'vhxa45zf',
    dataset: 'production',
    useCdn: false, // set to false if you want instant updates without caching
    apiVersion: '2024-03-01',
    perspective: isInIframe ? 'drafts' : 'published',
})