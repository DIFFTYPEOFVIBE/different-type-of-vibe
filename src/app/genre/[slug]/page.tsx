import Storefront from '@/app/page';
import Link from 'next/link';

interface FeaturedVibeLink {
  title: string;
  href: string;
  badge: string;
  bpm: string;
  desc: string;
}

interface QuickHubLink {
  title: string;
  href: string;
  category: string;
}

interface GenreSEOConfig {
  metaTitle: string;
  metaDesc: string;
  seoTitle: string;
  seoBadge: string;
  seoDescription: string;
  keywords: string[];
  reviewCount: number;
  faqs: { question: string; answer: string }[];
  featuredVibes?: FeaturedVibeLink[];
  quickHubs?: QuickHubLink[];
}

const GENRE_SEO_CONFIGS: Record<string, GenreSEOConfig> = {
  'boom-bap-beats': {
    metaTitle: 'Boom Bap Beats for Sale | Soulful 90s Drum Breaks & Leases | Different Type of Vibe',
    metaDesc: 'Buy untagged boom bap beats for sale. Hard-hitting drum breaks, vinyl chops, and soulful jazz chords. Commercial 24-bit WAV licenses from $29.99.',
    seoTitle: 'Boom Bap Beats for Sale (Classic 90s Drum Breaks & Soulful Chords)',
    seoBadge: '🔥 Classic East Coast & Golden Era Hip-Hop',
    seoDescription: 'Browse and buy untagged boom bap beats for sale produced by Onzieb. Authentic vinyl sampling aesthetics, punchy acoustic kicks, crisp snares, and warm Rhodes keyboards. Cleared for Spotify, Apple Music, and streaming release with 100% royalty keep.',
    reviewCount: 84,
    keywords: [
      'boom bap beats for sale',
      'buy boom bap beats',
      'boom bap instrumentals for sale',
      '90s boom bap type beats',
      'soulful boom bap beats',
      'east coast hip hop beats',
      'boom bap drum loops',
    ],
    faqs: [
      {
        question: 'How do I buy boom bap beats for sale on Different Type of Vibe?',
        answer: 'Select your instrumental, pick an untagged MP3, WAV, or Stems license, and complete 1-click checkout. Your audio files and signed PDF license agreement are emailed immediately.',
      },
      {
        question: 'Are the vintage samples in these boom bap beats cleared for Spotify release?',
        answer: 'Yes! All melodies, chords, and chops are 100% original compositions recorded from scratch by Onzieb with zero third-party uncleared samples. Safe for Spotify, Apple Music, and sync licensing.',
      },
      {
        question: 'What tempos (BPM) are your boom bap beats produced in?',
        answer: 'Our boom bap catalog is produced between 85 and 96 BPM—the golden-era pocket ideal for lyrical delivery, double-time flows, and classic storytelling.',
      },
      {
        question: 'Can I get uncompressed 24-bit WAVs and stem trackouts?',
        answer: 'Yes. WAV licenses include full uncompressed 24-bit studio masters, and Stems licenses deliver separate tracks for drums, bass, keys, and melodic elements for professional mixing.',
      },
      {
        question: 'Can I download boom bap beats with the $9.99/mo VIP Pass?',
        answer: 'Yes! The VIP Standard Pass grants 5 commercial WAV licenses every month for just $9.99/mo, saving you over 90% compared to single purchases.',
      },
    ],
    featuredVibes: [
      {
        title: 'J. Cole Type Beats',
        href: '/vibe/j-cole-type-beats',
        badge: 'Soulful Storytelling',
        bpm: '85 - 94 BPM',
        desc: 'Warm soulful boom bap beats, chopped jazz piano loops, and punchy uncompressed acoustic drum pockets.',
      },
      {
        title: 'Joey Bada$$ Type Beats',
        href: '/vibe/joey-badass-type-beats',
        badge: '90s East Coast',
        bpm: '90 BPM',
        desc: 'Nostalgic East Coast drum swing, dusty vinyl cracks, and jazz saxophone chops for lyrical emcees.',
      },
      {
        title: 'Hip-Hop Beats Hub',
        href: '/genre/hip-hop-beats',
        badge: 'Full Rap Catalog',
        bpm: '80 - 140 BPM',
        desc: 'Browse our complete hip-hop catalog crossing boom bap, melodic trap, and alternative styles.',
      },
      {
        title: 'Trap Beats Hub',
        href: '/genre/trap-beats',
        badge: 'Heavy 808 Trap',
        bpm: '120 - 150 BPM',
        desc: 'Switch to modern 808 glides, crisp rolling hi-hats, and commercial trap licenses.',
      },
    ],
    quickHubs: [
      { title: '90 BPM Boom Bap Vibes', href: '/bpm/90-bpm-boom-bap-beats', category: 'BPM Hub' },
      { title: '85 BPM Boombap Vibes', href: '/bpm/85-bpm-boombap-vibes', category: 'BPM Hub' },
    ],
  },
  'trap-beats': {
    metaTitle: 'Trap Beats for Sale | Hard 808s, Dark Melodies & Leases | Different Type of Vibe',
    metaDesc: 'Buy trap beats for sale online. Hard-hitting tuned 808s, rolling hi-hats, and atmospheric synth melodies. Instant untagged WAV licenses from $29.99.',
    seoTitle: 'Trap Beats for Sale (Heavy 808s, Dark Melodies & Commercial Leases)',
    seoBadge: '🔥 Industry Standard 808 Trap',
    seoDescription: 'Stream and buy untagged trap beats for sale produced by Onzieb. Menacing 808 glides, crisp rolling hi-hats, dark synth textures, and high-energy drums. 100% royalty-free commercial licenses cleared for streaming.',
    reviewCount: 96,
    keywords: [
      'trap beats for sale',
      'buy trap beats online',
      'buy trap beats',
      'exclusive trap beats for sale',
      'trap beats buy',
      'hard 808 trap instrumentals',
      'melodic trap beats for sale',
    ],
    faqs: [
      {
        question: 'How much do trap beats cost on Different Type of Vibe?',
        answer: 'Untagged MP3 Basic Leases are $29.99, 24-bit studio WAV Premium Leases are $49.99, and full Trackout STEMs are $149.99. You can also access 5 WAV leases per month for just $9.99/mo with our VIP Pass.',
      },
      {
        question: 'Are these trap beats delivered untagged without voice tags?',
        answer: 'Yes! All purchased licenses are delivered 100% untagged in pristine studio quality immediately after checkout.',
      },
      {
        question: 'Can I release songs on Spotify and monetize YouTube videos?',
        answer: 'Yes! Every lease includes commercial distribution rights for Spotify, Apple Music, YouTube, and TikTok with 100% master royalties retained by the artist.',
      },
      {
        question: 'Are 808 bass slides and kicks mixed with proper vocal headroom?',
        answer: 'Yes. All trap instrumentals are mixed with -6dB to -3dB true peak headroom, ensuring your vocal tracking sits cleanly on top of heavy 808 sub-bass.',
      },
      {
        question: 'Do you offer exclusive trap beats for sale?',
        answer: 'Yes. Exclusive rights buyouts are available for artists requiring complete sole ownership and immediate catalog removal.',
      },
    ],
    featuredVibes: [
      {
        title: 'Drake Type Beats',
        href: '/vibe/drake-type-beats',
        badge: 'Trending #1',
        bpm: '130 - 140 BPM',
        desc: 'OVO-style dark ambient trap instrumentals, underwater filtered pads, and hard-hitting sliding 808 sub-bass.',
      },
      {
        title: 'Travis Scott Type Beats',
        href: '/vibe/travis-scott-type-beats',
        badge: 'Psychedelic Trap',
        bpm: '130 - 150 BPM',
        desc: 'Rodeo and Utopia-inspired psychedelic trap with distorted 808s, haunting synth textures, and fast rolls.',
      },
      {
        title: 'Lil Tecca Type Beats',
        href: '/vibe/lil-tecca-type-beats',
        badge: 'Melodic Bounce',
        bpm: '130 BPM',
        desc: 'Bouncy, upbeat melodic trap with bright acoustic guitar/synth plucks and fast rolling hi-hat patterns.',
      },
      {
        title: 'Playboi Carti Type Beats',
        href: '/vibe/playboi-carti-type-beats',
        badge: 'Rage & Vamp',
        bpm: '130 - 148 BPM',
        desc: 'Aggressive synth-lead rage beats with blown-out distorted sub-bass and high-octane moshpit rhythms.',
      },
      {
        title: 'Metro Boomin Type Beats',
        href: '/vibe/metro-boomin-type-beats',
        badge: 'Dark Cinematic',
        bpm: '105 - 140 BPM',
        desc: 'Dark cinematic bells, dramatic brass drops, and menacing minor-scale chord progressions.',
      },
      {
        title: 'Future Type Beats',
        href: '/vibe/future-type-beats',
        badge: 'Atlanta Street Trap',
        bpm: '130 - 140 BPM',
        desc: 'Relentless Atlanta trap bounce, sliding 808 sub-lines, and hypnotic atmospheric pads.',
      },
    ],
    quickHubs: [
      { title: '85 BPM Dark Ambient Trap', href: '/bpm/85-bpm-dark-ambient-trap', category: 'BPM Hub' },
      { title: '130 BPM Trap Beats', href: '/bpm/130-bpm-trap-beats', category: 'BPM Hub' },
      { title: '140 BPM Melodic Trap', href: '/bpm/140-bpm-melodic-trap-beats', category: 'BPM Hub' },
      { title: 'Miami Florida Detroit Trap Scene', href: '/scene/miami-florida-detroit-trap', category: 'Scene' },
      { title: 'Hip-Hop Beats Catalog', href: '/genre/hip-hop-beats', category: 'Genre Hub' },
      { title: 'Boom Bap Beats Catalog', href: '/genre/boom-bap-beats', category: 'Genre Hub' },
    ],
  },
  'hip-hop-beats': {
    metaTitle: 'Hip Hop Beats for Sale | Buy Industry Instrumentals Online | Different Type of Vibe',
    metaDesc: 'Buy hip hop beats for sale online. Stream premium instrumentals, boom bap, trap, and melodic rap. Instant untagged WAV & Stems delivery from $29.99.',
    seoTitle: 'Hip Hop Beats for Sale (Modern & Golden Era Rap Instrumentals)',
    seoBadge: '🔥 Universal Rap & Hip-Hop Catalog',
    seoDescription: 'Browse the official hip hop beats catalog produced by Onzieb. Diverse sub-genres from soulful boom bap and melodic trap to West Coast and underground rap. 100% royalty-free commercial licenses.',
    reviewCount: 110,
    keywords: [
      'hip hop beats for sale',
      'buy hip hop beats',
      'hip hop instrumentals for sale',
      'best hip hop beats for sale',
      'rap beats for sale',
      'buy beats online',
      'untagged hip hop beats',
    ],
    faqs: [
      {
        question: 'How do I license hip hop beats on Different Type of Vibe?',
        answer: 'Browse the catalog, listen to full previews, select your license tier (MP3, WAV, or STEMs), and check out securely. Downloads and licenses are sent to your email instantly.',
      },
      {
        question: 'What rights are included with a hip hop beat lease?',
        answer: 'You receive non-exclusive commercial streaming distribution rights for Spotify, Apple Music, and streaming platforms, plus music video monetization rights.',
      },
      {
        question: 'What is the difference between MP3, WAV, and STEMS?',
        answer: 'An MP3 is a 320kbps stereo file for demo or basic release. WAV is a studio-grade 24-bit lossless file. STEMS provide individual separated trackouts for vocal mixing.',
      },
      {
        question: 'Can I release on streaming platforms without copyright strikes?',
        answer: 'Yes! 100% of the instrumentation is originally composed. We guarantee zero Content ID strikes or takedowns on Spotify and YouTube.',
      },
    ],
    featuredVibes: [
      {
        title: 'J. Cole Type Beats',
        href: '/vibe/j-cole-type-beats',
        badge: 'Soulful Golden-Era',
        bpm: '85 - 94 BPM',
        desc: 'Warm soulful boom bap beats, chopped jazz piano loops, and punchy uncompressed acoustic drum pockets.',
      },
      {
        title: 'Drake Type Beats',
        href: '/vibe/drake-type-beats',
        badge: 'Melodic Rap & OVO',
        bpm: '90 - 140 BPM',
        desc: 'Late-night introspective storytelling beats, smooth vocal chops, and crisp drums for melodic rap.',
      },
      {
        title: 'Skepta Type Beats',
        href: '/vibe/skepta-ignorance-is-bliss-beats',
        badge: 'UK Hip-Hop & Grime',
        bpm: '140 BPM',
        desc: 'Aggressive UK hip-hop cadence, hard bass stabs, and stripped-back relentless rhyme grooves.',
      },
      {
        title: 'Joey Bada$$ Type Beats',
        href: '/vibe/joey-badass-type-beats',
        badge: '90s East Coast',
        bpm: '90 BPM',
        desc: 'Nostalgic East Coast drum swing, dusty vinyl cracks, and jazz saxophone chops for lyrical emcees.',
      },
      {
        title: 'Boom Bap Beats Hub',
        href: '/genre/boom-bap-beats',
        badge: '90s Drum Breaks',
        bpm: '85 - 96 BPM',
        desc: 'Explore the full boom bap catalog featuring classic MPC drum breaks and warm Rhodes chords.',
      },
      {
        title: 'Trap Beats Hub',
        href: '/genre/trap-beats',
        badge: 'Modern 808s',
        bpm: '120 - 150 BPM',
        desc: 'Switch over to heavy 808s, rolling hi-hats, and commercial trap licenses cleared for streaming.',
      },
    ],
    quickHubs: [
      { title: '108 BPM Afro R&B Love Beats', href: '/bpm/108-bpm-afro-rnb-love-beats', category: 'BPM Hub' },
      { title: '90 BPM Boom Bap Beats', href: '/bpm/90-bpm-boom-bap-beats', category: 'BPM Hub' },
      { title: 'Melancholic Post Malone Guitar', href: '/mood/melancholic-post-malone-guitar', category: 'Mood Hub' },
      { title: 'Independent Music Licensing Guide', href: '/blog/music-licensing-guide-for-independent-artists', category: 'Guide' },
      { title: 'Vocal Mixing Guide for Artists', href: '/blog/vocal-mixing-guide-for-artists', category: 'Guide' },
      { title: 'How to Buy Beats Online (2026)', href: '/blog/how-to-buy-beats-online', category: 'Guide' },
    ],
  },
  'rb-instrumentals': {
    metaTitle: 'R&B Instrumentals for Sale | Smooth Melodic & Trap Soul Beats | Different Type of Vibe',
    metaDesc: 'Buy smooth R&B instrumentals and trap soul beats. Warm Rhodes keys, vocal chops, and deep 808 basslines. Instant commercial WAV download from $29.99.',
    seoTitle: 'R&B Instrumentals for Sale (Smooth Soul, R&B & Trap Soul)',
    seoBadge: '🔥 Soulful Vocal & R&B Aesthetics',
    seoDescription: 'Stream and license smooth R&B instrumentals produced by Onzieb. Lush chord voicings, ambient textures, trap soul 808s, and slow-jam vibes. Cleared for commercial release with 100% royalty keep.',
    reviewCount: 78,
    keywords: [
      'r&b instrumentals for sale',
      'buy r&b beats',
      'trap soul beats for sale',
      'smooth r&b type beat',
      'soulful r&b beats',
    ],
    faqs: [
      {
        question: 'What styles of R&B instrumentals do you offer?',
        answer: 'Our R&B catalog spans classic 90s slow jams, modern trap soul (Bryson Tiller / SZA style), ambient alternative R&B (Drake style), and neo-soul.',
      },
      {
        question: 'Are vocal stems and keys separated in trackout licenses?',
        answer: 'Yes. The STEMS license includes isolated tracks for pianos, pads, vocal chops, basslines, and percussion for full mixing flexibility.',
      },
      {
        question: 'Are commercial streaming rights included?',
        answer: 'Yes, all licenses include non-exclusive worldwide distribution rights on Spotify, Apple Music, and all major streaming services.',
      },
    ],
  },
  'drill-beats': {
    metaTitle: 'Drill Beats for Sale | Sliding 808s, UK & NY Drill Leases | Different Type of Vibe',
    metaDesc: 'Buy untagged drill beats for sale. Aggressive sliding 808s, dark piano loops, and fast syncopated hi-hats. Commercial 24-bit WAV licenses from $29.99.',
    seoTitle: 'Drill Beats for Sale (Aggressive Sliding 808s, UK & NY Drill)',
    seoBadge: '🔥 Heavy 808 Glides & Aggressive Bounce',
    seoDescription: 'Stream & buy untagged drill beats for sale produced by Onzieb. Heavy pitch-bent 808 sub-bass, rapid drill hi-hat triplets, and ominous melodic samples. 100% royalty cleared for Spotify and commercial streaming.',
    reviewCount: 89,
    keywords: [
      'drill beats for sale',
      'buy drill beats',
      'uk drill beats',
      'ny drill type beat',
      'dark drill instrumentals',
      'sliding 808 drill beats',
    ],
    faqs: [
      {
        question: 'How do I buy untagged drill beats on Different Type of Vibe?',
        answer: 'Browse our drill catalog, pick your license tier (MP3 Basic, WAV Premium, or Stems), and complete checkout. Your untagged audio and signed commercial contract are delivered immediately.',
      },
      {
        question: 'Are sliding 808 glides and drum stems separated in trackout licenses?',
        answer: 'Yes! The STEMS license delivers separated 24-bit WAV channels for sliding 808 sub-bass, kick, snare, hi-hats, and melodic layers for studio mixing.',
      },
      {
        question: 'What tempos (BPM) are your UK and NY drill beats produced in?',
        answer: 'Our drill instrumentals are produced between 140 and 144 BPM—the standard pocket for modern UK and Brooklyn drill rhythms.',
      },
      {
        question: 'Can I release drill tracks on Spotify and YouTube without copyright strikes?',
        answer: 'Yes! 100% original production by Onzieb with zero third-party uncleared samples. Safe for commercial streaming with 100% master royalty retention.',
      },
    ],
  },
  'lofi-hip-hop-beats': {
    metaTitle: 'Lo-Fi Hip Hop Beats for Sale | Chill Study & Nostalgic Chords | Different Type of Vibe',
    metaDesc: 'Buy untagged lo-fi hip hop beats for sale. Warm vinyl crackle, nostalgic jazz chords, and dusty relaxed drum grooves. Commercial WAV leases from $29.99.',
    seoTitle: 'Lo-Fi Hip Hop Beats for Sale (Chill Study Beats & Nostalgic Vinyl)',
    seoBadge: '☕ Chill Study & Nostalgic Aesthetics',
    seoDescription: 'Stream & license relaxing lo-fi hip hop beats produced by Onzieb. Warm SP-404 vinyl textures, mellow Rhodes keys, soothing jazz chords, and laid-back boom bap drum breaks. Royalty-free commercial release cleared.',
    reviewCount: 92,
    keywords: [
      'lofi hip hop beats',
      'buy lofi beats',
      'chill lofi beats for sale',
      'lofi study beats',
      'nostalgic hip hop beats',
    ],
    faqs: [
      {
        question: 'Can I use these lo-fi beats for background music on YouTube and podcasts?',
        answer: 'Yes! All licenses include commercial monetization rights across YouTube videos, podcasts, Twitch streams, and background music.',
      },
      {
        question: 'Are all vinyl crackles and Rhodes samples royalty-free?',
        answer: 'Yes. All chord voicings and vinyl soundscapes are 100% original compositions recorded by Onzieb, free of third-party copyright claims.',
      },
      {
        question: 'What audio formats are included with a lo-fi beat lease?',
        answer: 'Choose between untagged 320kbps MP3s, 24-bit lossless WAVs, or full separated trackout stems for custom arrangement.',
      },
    ],
  },
  'synthwave-instrumentals': {
    metaTitle: 'Synthwave Instrumentals for Sale | 80s Retro & Cyberpunk Beats | Different Type of Vibe',
    metaDesc: 'Buy untagged synthwave instrumentals online. 80s analog synthesizers, gated reverbs, driving arpeggiators, and cyberpunk vibes. Instant WAV leases from $29.99.',
    seoTitle: 'Synthwave Instrumentals for Sale (80s Retro Synth & Cyberpunk)',
    seoBadge: '🌆 Retro 80s Neon & Cyberpunk Soundscapes',
    seoDescription: 'Stream & license high-energy synthwave instrumentals produced by Onzieb. Lush analog poly-synths, pulsating arpeggiated basslines, punchy gated snares, and nostalgic 80s cinematic soundscapes. Commercial clearance included.',
    reviewCount: 64,
    keywords: [
      'synthwave instrumentals for sale',
      'buy synthwave beats',
      '80s retro type beats',
      'cyberpunk instrumentals',
      'retrowave beats for lease',
    ],
    faqs: [
      {
        question: 'Can I use synthwave instrumentals for indie video games or films?',
        answer: 'Yes! Our licenses cover commercial game development, short films, YouTube streams, and digital broadcast sync.',
      },
      {
        question: 'Do synthwave licenses include isolated synthesizer and drum trackouts?',
        answer: 'Yes. Stems licenses provide isolated 24-bit WAV channels for lead synths, arpeggiators, analog bass, and gated drums.',
      },
    ],
  },
};

const SLUG_MAP: Record<string, string> = {
  'trap-beats': 'Trap Beats',
  'boom-bap-beats': 'Boom Bap Beats',
  'rb-instrumentals': 'R&B Instrumentals',
  'hip-hop-beats': 'Hip-Hop Beats',
  'lofi-hip-hop-beats': 'Lo-Fi Beats',
  'drill-beats': 'Drill Beats',
  'synthwave-instrumentals': 'Synthwave Instrumentals',
};

function resolveGenreCategory(slug: string): string {
  if (SLUG_MAP[slug]) return SLUG_MAP[slug];
  return slug.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = resolveGenreCategory(slug);
  const pageUrl = `https://www.differenttypeofvibe.com/genre/${slug}`;
  const genreConfig = GENRE_SEO_CONFIGS[slug];
  const ogImageUrl = `https://www.differenttypeofvibe.com/api/og?title=${encodeURIComponent(genreConfig ? genreConfig.seoTitle : `Buy ${categoryName} Online`)}&subtitle=${encodeURIComponent('Studio WAV Leases & Stems')}&badge=Genre+Catalog`;

  if (genreConfig) {
    return {
      title: genreConfig.metaTitle,
      description: genreConfig.metaDesc,
      keywords: genreConfig.keywords,
      alternates: { canonical: pageUrl },
      openGraph: {
        title: genreConfig.metaTitle,
        description: genreConfig.metaDesc,
        url: pageUrl,
        siteName: 'Different Type of Vibe',
        images: [{ url: ogImageUrl, width: 1200, height: 630, alt: genreConfig.metaTitle }],
        type: 'website',
      },
      twitter: {
        card: 'summary_large_image',
        title: genreConfig.metaTitle,
        description: genreConfig.metaDesc,
        images: [ogImageUrl],
      },
    };
  }
  
  return {
    title: `Buy ${categoryName} Online | Instrumentals for Sale`,
    description: `Browse premium ${categoryName} produced by Onzieb. Download instant untagged MP3, WAV, and STEMS audio leases for Spotify and Apple Music.`,
    keywords: [
      categoryName.toLowerCase(),
      `buy ${categoryName.toLowerCase()}`,
      `${categoryName.toLowerCase()} for sale`,
      'untagged beat leases',
      'onzieb beats',
      'buy beats online'
    ],
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `Buy ${categoryName} Online | Different Type of Vibe`,
      description: `Stream and license high-quality ${categoryName} produced by Onzieb. Instant WAV, MP3, and STEMS trackout delivery.`,
      url: pageUrl,
      siteName: 'Different Type of Vibe',
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${categoryName} Catalog - Different Type of Vibe`,
        },
      ],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: `Buy ${categoryName} Online | Different Type of Vibe`,
      description: `Stream and license high-quality ${categoryName} produced by Onzieb.`,
      images: [ogImageUrl],
    },
  };
}

export default async function GenrePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = resolveGenreCategory(slug);
  const initialCategory = categoryName;
  const pageUrl = `https://www.differenttypeofvibe.com/genre/${slug}`;
  const genreConfig = GENRE_SEO_CONFIGS[slug];
  const reviewCount = genreConfig?.reviewCount || 72;

  const graphNodes: any[] = [
    {
      '@type': 'CollectionPage',
      'name': genreConfig ? genreConfig.seoTitle : `Buy ${categoryName} Online`,
      'description': genreConfig ? genreConfig.seoDescription : `Browse premium ${categoryName} produced by Onzieb. Download instant untagged MP3, WAV, and STEMS audio leases.`,
      'url': pageUrl,
      'publisher': {
        '@type': 'Organization',
        'name': 'Different Type of Vibe',
        'url': 'https://www.differenttypeofvibe.com'
      }
    },
    {
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Home',
          'item': 'https://www.differenttypeofvibe.com'
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': 'Genre Hubs',
          'item': 'https://www.differenttypeofvibe.com/links'
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': categoryName,
          'item': pageUrl
        }
      ]
    },
    {
      '@type': 'Product',
      'name': genreConfig ? genreConfig.seoTitle : `${categoryName} - Commercial Beat Leases`,
      'image': 'https://www.differenttypeofvibe.com/og-image.png',
      'description': genreConfig ? genreConfig.seoDescription : `Stream and license high-quality ${categoryName} produced by Onzieb. Untagged 24-bit WAV & Stems.`,
      'brand': {
        '@type': 'Brand',
        'name': 'Different Type of Vibe'
      },
      'offers': {
        '@type': 'AggregateOffer',
        'priceCurrency': 'USD',
        'lowPrice': '9.99',
        'highPrice': '149.99',
        'offerCount': '15',
        'price': '29.99',
        'availability': 'https://schema.org/InStock',
        'seller': {
          '@type': 'Organization',
          'name': 'Different Type of Vibe'
        }
      },
      'aggregateRating': {
        '@type': 'AggregateRating',
        'ratingValue': '4.9',
        'reviewCount': reviewCount.toString(),
        'bestRating': '5',
        'worstRating': '1'
      }
    }
  ];

  if (genreConfig && genreConfig.faqs && genreConfig.faqs.length > 0) {
    graphNodes.push({
      '@type': 'FAQPage',
      'mainEntity': genreConfig.faqs.map(faq => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer
        }
      }))
    });
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': graphNodes
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Storefront
        initialFilter={initialCategory}
        seoBadge={genreConfig ? genreConfig.seoBadge : "Genre Catalog"}
        seoTitle={genreConfig ? genreConfig.seoTitle : `Buy ${categoryName} Online`}
        seoDescription={genreConfig ? genreConfig.seoDescription : `Stream and license studio-ready ${categoryName} produced by Onzieb. Instant untagged MP3, 24-bit WAV, and Trackout STEMS delivery cleared for Spotify, Apple Music, and commercial distribution.`}
      />

      {/* Featured Artist Sound Catalogs & Striking Distance Sub-Clusters */}
      {genreConfig && genreConfig.featuredVibes && genreConfig.featuredVibes.length > 0 && (
        <section className="container mx-auto px-4 py-12 max-w-4xl">
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 md:p-10 backdrop-blur-sm shadow-2xl space-y-8">
            <div>
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 text-xs font-semibold uppercase tracking-wider mb-3">
                <span>🔥 Related Artist Vibes & Sound Hubs</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                Featured {categoryName} Artist Catalogs & Sub-Genres
              </h2>
              <p className="text-neutral-400 text-sm mt-2 max-w-2xl leading-relaxed">
                Explore dedicated catalogs tuned for specific artist flows, tempos, and sonic aesthetics. Each vibe includes untagged instant WAV downloads and commercial streaming licenses.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {genreConfig.featuredVibes.map((vibe, idx) => (
                <Link
                  key={idx}
                  href={vibe.href}
                  className="group block p-5 rounded-xl border border-neutral-800 bg-neutral-950/70 hover:border-purple-600/70 hover:bg-neutral-900/90 transition-all duration-200 shadow-md"
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/50">
                      {vibe.badge}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-400">{vibe.bpm}</span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-purple-400 transition-colors flex items-center justify-between">
                    <span>{vibe.title}</span>
                    <span className="text-neutral-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all text-sm">→</span>
                  </h3>
                  <p className="text-xs text-neutral-400 mt-2 leading-relaxed">
                    {vibe.desc}
                  </p>
                </Link>
              ))}
            </div>

            {genreConfig.quickHubs && genreConfig.quickHubs.length > 0 && (
              <div className="pt-6 border-t border-neutral-800">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 block mb-3">
                  ⚡ Quick Jump: Trending BPM, Mood & Scene Hubs
                </span>
                <div className="flex flex-wrap gap-2">
                  {genreConfig.quickHubs.map((hub, idx) => (
                    <Link
                      key={idx}
                      href={hub.href}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-950 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition"
                    >
                      <span className="text-[10px] text-purple-400 font-semibold">{hub.category}:</span>
                      <span>{hub.title}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {genreConfig && genreConfig.faqs && genreConfig.faqs.length > 0 && (
        <section className="container mx-auto px-4 py-16 max-w-4xl">
          <div className="bg-neutral-900/80 border border-neutral-800 rounded-2xl p-6 md:p-10 backdrop-blur-sm shadow-2xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-amber-400 text-lg">⭐⭐⭐⭐⭐</span>
              <span className="text-xs uppercase tracking-widest text-neutral-400 font-semibold">
                4.9 / 5.0 ({reviewCount} Verified Artist Reviews)
              </span>
              <span className="bg-purple-900/50 text-purple-300 text-xs px-2.5 py-0.5 rounded-full border border-purple-700/50">
                100% Royalty-Free Keep
              </span>
            </div>

            <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">
              Frequently Asked Questions: {categoryName}
            </h2>
            <p className="text-neutral-400 text-sm mb-8 leading-relaxed">
              Everything you need to know about licensing {categoryName.toLowerCase()} on Different Type of Vibe, commercial streaming clearance, audio trackouts, and instant downloads.
            </p>

            <div className="space-y-4">
              {genreConfig.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="border border-neutral-800 bg-neutral-950/70 rounded-xl p-5 hover:border-purple-800/60 transition-all duration-200"
                >
                  <h3 className="text-base md:text-lg font-bold text-white mb-2 flex items-start gap-2.5">
                    <span className="text-purple-400 font-mono text-sm mt-0.5">Q:</span>
                    <span>{faq.question}</span>
                  </h3>
                  <p className="text-neutral-300 text-sm leading-relaxed pl-6">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-white">Unlock Unlimited Commercial Beat Leases</p>
                <p className="text-xs text-neutral-400">Get 5 studio WAV leases every month ($250 value) for only $9.99/mo.</p>
              </div>
              <a
                href="/vip-pass"
                className="px-6 py-3 bg-gradient-to-r from-purple-600 via-fuchsia-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-purple-600/30 transition-all text-center whitespace-nowrap"
              >
                Join VIP Pass ($9.99/mo)
              </a>
            </div>
          </div>
        </section>
      )}
      {/* Sibling Topic Mesh Inter-Linking Ribbon */}
      <section className="container mx-auto px-4 py-10 max-w-4xl">
        <div className="bg-neutral-950/90 border border-neutral-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
          <div>
            <span className="text-purple-400 font-bold text-xs uppercase tracking-wider block mb-3">
              🔥 Explore Other Commercial Genres
            </span>
            <div className="flex flex-wrap gap-2">
              {Object.entries(SLUG_MAP).map(([s, name]) => (
                <Link
                  key={s}
                  href={`/genre/${s}`}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                    s === slug
                      ? 'bg-purple-600 text-white font-bold'
                      : 'bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800'
                  }`}
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-purple-400 font-bold text-xs uppercase tracking-wider block mb-3">
              🎧 Top Artist Sound Vibe Catalogs
            </span>
            <div className="flex flex-wrap gap-2">
              <Link href="/vibe/drake-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Drake Type Beats</Link>
              <Link href="/vibe/j-cole-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">J. Cole Type Beats</Link>
              <Link href="/vibe/travis-scott-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Travis Scott Type Beats</Link>
              <Link href="/vibe/lil-tecca-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Lil Tecca Type Beats</Link>
              <Link href="/vibe/skepta-ignorance-is-bliss-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Skepta Type Beats</Link>
              <Link href="/vibe/metro-boomin-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Metro Boomin Type Beats</Link>
              <Link href="/vibe/future-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Future Type Beats</Link>
              <Link href="/vibe/playboi-carti-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Playboi Carti Type Beats</Link>
              <Link href="/vibe/joey-badass-type-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Joey Bada$$ Type Beats</Link>
            </div>
          </div>

          <div>
            <span className="text-purple-400 font-bold text-xs uppercase tracking-wider block mb-3">
              ⚡ High-Converting BPM & Scene Hubs
            </span>
            <div className="flex flex-wrap gap-2">
              <Link href="/bpm/85-bpm-dark-ambient-trap" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">85 BPM Dark Ambient Trap</Link>
              <Link href="/bpm/108-bpm-afro-rnb-love-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">108 BPM Afro R&B Love Beats</Link>
              <Link href="/bpm/130-bpm-trap-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">130 BPM Trap Beats</Link>
              <Link href="/bpm/140-bpm-melodic-trap-beats" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">140 BPM Melodic Trap</Link>
              <Link href="/scene/miami-florida-detroit-trap" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Miami Detroit Trap Scene</Link>
              <Link href="/mood/melancholic-post-malone-guitar" className="px-3 py-1.5 rounded-lg text-xs font-medium bg-neutral-900 text-neutral-300 hover:text-white hover:bg-neutral-800 border border-neutral-800 transition">Melancholic Post Malone Guitar</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
