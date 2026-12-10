import { MetadataRoute } from 'next'
import { createClient } from '@supabase/supabase-js'

// Revalidate sitemap every hour so newly published blog posts appear automatically
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.flashtts.com'

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}`, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/text-to-speech`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/voice-cloning`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/audiobook`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/pricing`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/tools`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/contact`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/blog`, changeFrequency: 'daily', priority: 0.8 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/terms`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/refund`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/voice-cloning-policy`, changeFrequency: 'monthly', priority: 0.4 },
    { url: `${baseUrl}/editorial-policy` },
    { url: `${baseUrl}/tools/tts-cost-calculator` },
    { url: `${baseUrl}/tools/words-to-audio` },
    { url: `${baseUrl}/tools/audio-file-size-calculator` },
    { url: `${baseUrl}/tools/voiceover-script-calculator` },
    { url: `${baseUrl}/tools/tts-character-counter` },
    { url: `${baseUrl}/tools/audiobook-length-calculator` },
    { url: `${baseUrl}/tools/audio-bitrate-calculator` },
    // Comparison Pages
    { url: `${baseUrl}/vs`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/elevenlabs`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/murf`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/speechify`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/lovo`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/wellsaid`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/naturalreader`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/cartesia`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/vs/fish-audio`, changeFrequency: 'weekly', priority: 0.8 },
    // Regional Indic Language Pages
    { url: `${baseUrl}/text-to-speech/hindi`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/text-to-speech/punjabi`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/text-to-speech/marathi`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/text-to-speech/gujarati`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/text-to-speech/kannada`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/text-to-speech/malayalam`, changeFrequency: 'weekly', priority: 0.8 },
  ]

  let blogRoutes: MetadataRoute.Sitemap = []
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey)
      const { data: posts, error } = await supabase
        .from('blog_posts')
        .select('slug, published_at, updated_at')
        .eq('status', 'published')

      if (error) {
        console.error('Error fetching blog posts for sitemap:', error)
      } else if (posts && posts.length > 0) {
        blogRoutes = posts
          .filter((post) => post.slug && typeof post.slug === 'string')
          .map((post) => {
            const cleanSlug = post.slug.trim().replace(/^[\/\\]+|[\/\\]+$/g, '')
            const lastModDate = post.updated_at
              ? new Date(post.updated_at)
              : post.published_at
              ? new Date(post.published_at)
              : undefined

            return {
              url: `${baseUrl}/blog/${cleanSlug}`,
              lastModified: lastModDate,
              changeFrequency: 'weekly' as const,
              priority: 0.7,
            }
          })
      }
    }
  } catch (err) {
    console.error('Failed to generate blog sitemap entries:', err)
  }

  return [...staticRoutes, ...blogRoutes]
}
