import { getSortedPostsData } from '@/lib/markdown';
import { NextResponse } from 'next/server';

export async function GET() {
  const posts = await getSortedPostsData();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://abdelhadi-essabri.netlify.app';
  
  const atom = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>Abdelhadi Essabri - Ingénieur IA & Machine Learning Blog</title>
  <subtitle>Articles sur l'Intelligence Artificielle, Machine Learning, IA Agentique, LLM et MLOps par Abdelhadi Essabri</subtitle>
  <link href="${baseUrl}" />
  <link href="${baseUrl}/atom.xml" rel="self" type="application/atom+xml" />
  <id>${baseUrl}/atom.xml</id>
  <updated>${new Date().toISOString()}</updated>
  <author>
    <name>Abdelhadi Essabri</name>
    <email>${process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'essabriabdelhadi28@gmail.com'}</email>
  </author>
  <icon>${baseUrl}/icons/icon-192x192.png</icon>
  <logo>${baseUrl}/og-image.png</logo>
${posts.map(post => `
  <entry>
    <title><![CDATA[${post.title}]]></title>
    <link href="${baseUrl}/blog/${post.id}" />
    <id>${baseUrl}/blog/${post.id}</id>
    <updated>${new Date(post.date).toISOString()}</updated>
    <summary><![CDATA[${post.description}]]></summary>
    <category term="${post.category || 'Intelligence Artificielle'}" />
${post.tags ? post.tags.map(tag => `    <category term="${tag}" />`).join('') : ''}
    <author>
      <name>Abdelhadi Essabri</name>
    </author>
  </entry>
`).join('')}
</feed>`;

  return new NextResponse(atom, {
    headers: {
      'Content-Type': 'application/atom+xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}