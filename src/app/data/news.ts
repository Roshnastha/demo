export interface NewsArticleType {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  publishedAt: string;
  readTime: string;
  image: string;
  views: string;
  comments: number;
  tags: string[];
}

export const newsData: Record<number, NewsArticleType> = {
  1: {
    id: 1,
    title: 'Revolutionary AI Technology Transforms Healthcare Industry',
    excerpt: 'New artificial intelligence breakthrough promises to revolutionize patient care and medical diagnosis across global healthcare systems.',
    content: `
      <p>In a groundbreaking development that could reshape the future of healthcare, researchers at leading medical institutions have unveiled an artificial intelligence system capable of diagnosing complex medical conditions with unprecedented accuracy.</p>
      <p>The new AI technology, developed through a collaboration between Stanford Medical School and Google Health, demonstrates remarkable capabilities in analyzing medical imaging, patient data, and symptom patterns to provide rapid and accurate diagnoses.</p>
      <h3>Key Breakthrough Features</h3>
      <ul>
        <li><strong>Advanced Pattern Recognition:</strong> The AI can identify subtle patterns in medical scans that human doctors might miss</li>
        <li><strong>Real-time Analysis:</strong> Diagnoses can be generated in minutes rather than hours or days</li>
        <li><strong>Multi-modal Integration:</strong> The system combines data from various sources including lab results, imaging, and patient history</li>
        <li><strong>Continuous Learning:</strong> The AI improves its accuracy with each case it analyzes</li>
      </ul>
      <p>Dr. Sarah Chen, lead researcher on the project, explains: "This technology represents a paradigm shift in how we approach medical diagnosis. We're not replacing doctors, but rather providing them with an incredibly powerful tool that can enhance their decision-making capabilities."</p>
    `,
    category: 'Technology',
    author: 'Dr. Sarah Chen',
    publishedAt: '2 hours ago',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg?auto=compress&cs=tinysrgb&w=1200',
    views: '15.2k',
    comments: 89,
    tags: ['AI', 'Healthcare', 'Technology', 'Medical Research'],
  },
  2: {
    id: 2,
    title: 'Global Economic Summit Yields Surprising Results',
    excerpt: 'World leaders announce unprecedented cooperation agreement that could reshape international trade relationships.',
    content: `
      <p>The annual Global Economic Summit concluded yesterday with announcements that have sent shockwaves through international markets and diplomatic circles. World leaders from the G20 nations reached a comprehensive agreement on trade cooperation that many experts are calling the most significant economic accord since the Bretton Woods Agreement.</p>
      <h3>Key Agreement Points</h3>
      <ul>
        <li><strong>Unified Digital Currency Framework:</strong> A coordinated approach to central bank digital currencies (CBDCs)</li>
        <li><strong>Green Trade Incentives:</strong> Preferential trade terms for environmentally sustainable products</li>
        <li><strong>Supply Chain Resilience:</strong> Joint strategic reserves and alternative sourcing agreements</li>
        <li><strong>Technology Transfer:</strong> Streamlined processes for sharing critical technologies</li>
      </ul>
      <p>President Maria Rodriguez of the European Council stated: "This agreement represents a new era of international cooperation. We're moving beyond traditional trade barriers to create a more resilient and sustainable global economy."</p>
    `,
    category: 'Politics',
    author: 'Michael Rodriguez',
    publishedAt: '4 hours ago',
    readTime: '7 min read',
    image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1200',
    views: '22.8k',
    comments: 156,
    tags: ['Economics', 'Politics', 'Trade', 'International Relations'],
  },
  3: {
    id: 3,
    title: 'Space Exploration Reaches New Milestone',
    excerpt: 'Historic mission to Mars reveals groundbreaking discoveries about potential for human colonization.',
    content: `
      <p>NASA's latest Mars mission has achieved a historic breakthrough that brings humanity one step closer to establishing a permanent presence on the Red Planet. The Perseverance rover, working in conjunction with the Ingenuity helicopter, has discovered substantial underground water reserves and confirmed the presence of organic compounds in Martian soil.</p>
      <h3>Major Discoveries</h3>
      <ul>
        <li><strong>Underground Water Reserves:</strong> Extensive aquifers located 2-3 meters below the surface</li>
        <li><strong>Organic Compounds:</strong> Complex carbon-based molecules indicating potential past life</li>
        <li><strong>Mineral Deposits:</strong> Rich concentrations of materials essential for construction and fuel production</li>
        <li><strong>Atmospheric Conditions:</strong> More favorable radiation shielding than previously thought</li>
      </ul>
      <p>Dr. Elena Vasquez, mission lead scientist, explained: "These findings fundamentally change our understanding of Mars' habitability. We're not just talking about visiting Mars anymore – we're talking about the real possibility of sustainable human settlement."</p>
    `,
    category: 'Science',
    author: 'Prof. Elena Vasquez',
    publishedAt: '6 hours ago',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/796206/pexels-photo-796206.jpeg?auto=compress&cs=tinysrgb&w=1200',
    views: '31.5k',
    comments: 203,
    tags: ['Space', 'Mars', 'NASA', 'Exploration'],
  },
};
