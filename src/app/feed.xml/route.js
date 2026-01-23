import { Feed } from 'feed'

export async function GET(req) {
  let siteUrl = process.env.NEXT_PUBLIC_SITE_URL

  if (!siteUrl) {
    throw Error('Missing NEXT_PUBLIC_SITE_URL environment variable')
  }

  let author = {
    name: 'Papa Andoh Duncan', // Update this to your name
    email: 'andohd4@gmail.com',
  }

  let feed = new Feed({
    title: author.name,
    description: 'Portfolio and Clinical Data Science Projects',
    author,
    id: siteUrl,
    link: siteUrl,
    image: `${siteUrl}/favicon.ico`,
    copyright: `All rights reserved ${new Date().getFullYear()}`,
    generator: 'Next.js RSS Feed Generator',
  })

  // We are returning an empty feed for now since articles are not needed.
  return new Response(feed.rss2(), {
    status: 200,
    headers: {
      'content-type': 'application/xml',
      'cache-control': 's-maxage=31556952',
    },
  })
}