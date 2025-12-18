export interface Tool {
  id: string;
  name: string;
  logo: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  pricing: "Free" | "Freemium" | "Paid";
  rating: number;
  reviewCount: number;
  tags: string[];
  website: string;
  features: string[];
  screenshots: string[];
  pros: string[];
  cons: string[];
  lastUpdated: string;
}

export const categories = [
  "Writing",
  "Image Generation",
  "Code Assistant",
  "Video Editing",
  "Audio & Music",
  "Productivity",
  "Research",
  "Marketing"
];

export const mockTools: Tool[] = [
  {
    id: "1",
    name: "ChatGPT",
    logo: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=48&h=48&fit=crop",
    shortDescription: "Advanced conversational AI for writing, coding, and problem-solving",
    fullDescription: "ChatGPT is a state-of-the-art language model that can help with writing, coding, analysis, and creative tasks. It uses advanced natural language processing to understand context and provide meaningful responses.",
    category: "Writing",
    pricing: "Freemium",
    rating: 4.8,
    reviewCount: 12453,
    tags: ["Conversational AI", "Writing", "Coding", "Research"],
    website: "https://chat.openai.com",
    features: [
      "Natural language conversations",
      "Code generation and debugging",
      "Content writing and editing",
      "Data analysis and visualization",
      "Multi-language support"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=800&h=600&fit=crop"
    ],
    pros: [
      "Highly accurate responses",
      "Fast response time",
      "Versatile applications",
      "Regular updates and improvements"
    ],
    cons: [
      "Requires subscription for advanced features",
      "May occasionally provide outdated information",
      "Usage limits on free tier"
    ],
    lastUpdated: "2025-12-15"
  },
  {
    id: "2",
    name: "Midjourney",
    logo: "https://images.unsplash.com/photo-1686191128892-5975a0623fec?w=48&h=48&fit=crop",
    shortDescription: "Create stunning AI-generated artwork and images from text prompts",
    fullDescription: "Midjourney is a powerful AI image generation tool that transforms text descriptions into high-quality artwork. Perfect for designers, artists, and creative professionals.",
    category: "Image Generation",
    pricing: "Paid",
    rating: 4.7,
    reviewCount: 8921,
    tags: ["AI Art", "Image Generation", "Design", "Creative"],
    website: "https://www.midjourney.com",
    features: [
      "Text-to-image generation",
      "Multiple art styles",
      "High-resolution output",
      "Style customization",
      "Upscaling capabilities"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1686191128892-5975a0623fec?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=600&fit=crop"
    ],
    pros: [
      "Exceptional image quality",
      "Wide variety of styles",
      "Active community",
      "Regular model updates"
    ],
    cons: [
      "No free tier",
      "Discord-based interface",
      "Learning curve for prompts"
    ],
    lastUpdated: "2025-12-10"
  },
  {
    id: "3",
    name: "GitHub Copilot",
    logo: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=48&h=48&fit=crop",
    shortDescription: "AI pair programmer that suggests code completions in real-time",
    fullDescription: "GitHub Copilot is an AI-powered code completion tool that helps developers write code faster and with fewer errors. It integrates seamlessly with popular IDEs.",
    category: "Code Assistant",
    pricing: "Paid",
    rating: 4.5,
    reviewCount: 15632,
    tags: ["Coding", "AI Assistant", "Productivity", "Development"],
    website: "https://github.com/features/copilot",
    features: [
      "Real-time code suggestions",
      "Multi-language support",
      "Context-aware completions",
      "Function generation",
      "Test case creation"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop"
    ],
    pros: [
      "Increases coding productivity",
      "Learns from context",
      "Supports many languages",
      "IDE integration"
    ],
    cons: [
      "Subscription required",
      "Occasional incorrect suggestions",
      "Privacy concerns for some"
    ],
    lastUpdated: "2025-12-12"
  },
  {
    id: "4",
    name: "Runway ML",
    logo: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=48&h=48&fit=crop",
    shortDescription: "AI-powered video editing with automated effects and enhancements",
    fullDescription: "Runway ML brings AI to video editing with features like background removal, object tracking, and automated effects. Perfect for content creators and video professionals.",
    category: "Video Editing",
    pricing: "Freemium",
    rating: 4.6,
    reviewCount: 5234,
    tags: ["Video Editing", "AI Effects", "Content Creation"],
    website: "https://runwayml.com",
    features: [
      "AI background removal",
      "Object tracking",
      "Style transfer",
      "Automated color grading",
      "Text-to-video generation"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=800&h=600&fit=crop"
    ],
    pros: [
      "Powerful AI features",
      "Intuitive interface",
      "Regular updates",
      "Free tier available"
    ],
    cons: [
      "Limited free credits",
      "Can be resource-intensive",
      "Some features require learning"
    ],
    lastUpdated: "2025-12-08"
  },
  {
    id: "5",
    name: "Murf AI",
    logo: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=48&h=48&fit=crop",
    shortDescription: "Convert text to realistic speech with AI-powered voice generation",
    fullDescription: "Murf AI provides studio-quality voiceovers using AI. Choose from over 120 voices in 20 languages for your videos, presentations, and podcasts.",
    category: "Audio & Music",
    pricing: "Freemium",
    rating: 4.4,
    reviewCount: 3876,
    tags: ["Voice Generation", "Text-to-Speech", "Audio"],
    website: "https://murf.ai",
    features: [
      "120+ realistic voices",
      "20+ languages",
      "Voice customization",
      "Pronunciation editor",
      "Background music"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=800&h=600&fit=crop"
    ],
    pros: [
      "Natural-sounding voices",
      "Many language options",
      "Easy to use",
      "Commercial license included"
    ],
    cons: [
      "Limited free minutes",
      "Premium voices cost extra",
      "Export limits on free tier"
    ],
    lastUpdated: "2025-12-05"
  },
  {
    id: "6",
    name: "Notion AI",
    logo: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=48&h=48&fit=crop",
    shortDescription: "AI writing assistant integrated into your Notion workspace",
    fullDescription: "Notion AI helps you write, brainstorm, edit, and summarize right inside Notion. It's your AI-powered thought partner for productivity.",
    category: "Productivity",
    pricing: "Paid",
    rating: 4.6,
    reviewCount: 6543,
    tags: ["Writing", "Productivity", "Note-taking", "Brainstorming"],
    website: "https://www.notion.so/product/ai",
    features: [
      "AI writing assistance",
      "Content summarization",
      "Brainstorming tools",
      "Translation",
      "Task automation"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
    ],
    pros: [
      "Seamless Notion integration",
      "Multiple AI functions",
      "Clean interface",
      "Collaborative features"
    ],
    cons: [
      "Requires Notion subscription",
      "Add-on cost",
      "Limited outside Notion"
    ],
    lastUpdated: "2025-12-14"
  },
  {
    id: "7",
    name: "Perplexity AI",
    logo: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=48&h=48&fit=crop",
    shortDescription: "AI-powered answer engine with cited sources for research",
    fullDescription: "Perplexity AI combines the power of large language models with web search to provide accurate, sourced answers to your questions. Perfect for research and fact-checking.",
    category: "Research",
    pricing: "Freemium",
    rating: 4.7,
    reviewCount: 4321,
    tags: ["Research", "Search", "AI Assistant", "Citations"],
    website: "https://www.perplexity.ai",
    features: [
      "Real-time web search",
      "Source citations",
      "Follow-up questions",
      "Multiple AI models",
      "Thread-based conversations"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop"
    ],
    pros: [
      "Accurate information",
      "Always cites sources",
      "Fast responses",
      "Clean interface"
    ],
    cons: [
      "Limited queries on free tier",
      "Sometimes verbose",
      "Newer platform"
    ],
    lastUpdated: "2025-12-16"
  },
  {
    id: "8",
    name: "Jasper AI",
    logo: "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=48&h=48&fit=crop",
    shortDescription: "AI content platform for marketing teams and creators",
    fullDescription: "Jasper is an AI writing assistant designed for marketing teams. Create blog posts, social media content, ad copy, and more with AI assistance.",
    category: "Marketing",
    pricing: "Paid",
    rating: 4.5,
    reviewCount: 7654,
    tags: ["Marketing", "Content Creation", "Copywriting", "SEO"],
    website: "https://www.jasper.ai",
    features: [
      "50+ templates",
      "Brand voice customization",
      "SEO mode",
      "Team collaboration",
      "Multi-language support"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1455849318743-b2233052fcff?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=600&fit=crop"
    ],
    pros: [
      "Great for marketing content",
      "Brand voice feature",
      "Many templates",
      "SEO optimization"
    ],
    cons: [
      "Expensive for individuals",
      "No free tier",
      "Can need editing"
    ],
    lastUpdated: "2025-12-11"
  },
  {
    id: "9",
    name: "DALL-E 3",
    logo: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=48&h=48&fit=crop",
    shortDescription: "OpenAI's latest image generation model with improved accuracy",
    fullDescription: "DALL-E 3 is OpenAI's most advanced image generation model, offering improved understanding of prompts and higher quality outputs than previous versions.",
    category: "Image Generation",
    pricing: "Paid",
    rating: 4.8,
    reviewCount: 9876,
    tags: ["AI Art", "Image Generation", "OpenAI", "Creative"],
    website: "https://openai.com/dall-e-3",
    features: [
      "Advanced prompt understanding",
      "High-resolution images",
      "Style consistency",
      "Safety features",
      "ChatGPT integration"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&h=600&fit=crop"
    ],
    pros: [
      "Excellent prompt accuracy",
      "High quality outputs",
      "Easy to use",
      "ChatGPT integration"
    ],
    cons: [
      "Requires ChatGPT Plus",
      "Usage limits",
      "No API access yet"
    ],
    lastUpdated: "2025-12-17"
  },
  {
    id: "10",
    name: "Claude",
    logo: "https://images.unsplash.com/photo-1676911809746-7b02c4c560c8?w=48&h=48&fit=crop",
    shortDescription: "Anthropic's AI assistant focused on being helpful, harmless, and honest",
    fullDescription: "Claude is an AI assistant by Anthropic that excels at analysis, coding, writing, and having nuanced conversations while maintaining strong safety principles.",
    category: "Writing",
    pricing: "Freemium",
    rating: 4.7,
    reviewCount: 5432,
    tags: ["AI Assistant", "Writing", "Coding", "Analysis"],
    website: "https://www.anthropic.com/claude",
    features: [
      "Long context window",
      "Code analysis",
      "Document understanding",
      "Multi-turn conversations",
      "Safety-focused design"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1676911809746-7b02c4c560c8?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1655393001768-d946c97d6fd1?w=800&h=600&fit=crop"
    ],
    pros: [
      "Very nuanced responses",
      "Strong at analysis",
      "Large context window",
      "Honest about limitations"
    ],
    cons: [
      "Limited free tier",
      "Fewer integrations",
      "Conservative responses"
    ],
    lastUpdated: "2025-12-13"
  },
  {
    id: "11",
    name: "Grammarly",
    logo: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=48&h=48&fit=crop",
    shortDescription: "AI-powered writing assistant for grammar, style, and clarity",
    fullDescription: "Grammarly uses AI to help you write clearly and mistake-free. Get suggestions for grammar, spelling, style, and tone across all your apps and websites.",
    category: "Writing",
    pricing: "Freemium",
    rating: 4.6,
    reviewCount: 18234,
    tags: ["Writing", "Grammar", "Editing", "Productivity"],
    website: "https://www.grammarly.com",
    features: [
      "Grammar and spelling checks",
      "Style suggestions",
      "Tone detection",
      "Plagiarism detection",
      "Browser extension"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1432821596592-e2c18b78144f?w=800&h=600&fit=crop"
    ],
    pros: [
      "Works everywhere",
      "Comprehensive checks",
      "Easy to use",
      "Good free tier"
    ],
    cons: [
      "Premium features cost extra",
      "Can be overly cautious",
      "Privacy concerns"
    ],
    lastUpdated: "2025-12-09"
  },
  {
    id: "12",
    name: "Copy.ai",
    logo: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=48&h=48&fit=crop",
    shortDescription: "AI copywriting tool for marketing content and sales copy",
    fullDescription: "Copy.ai helps marketers and businesses create compelling copy fast. Generate blog posts, social media content, ad copy, and more with AI assistance.",
    category: "Marketing",
    pricing: "Freemium",
    rating: 4.4,
    reviewCount: 6789,
    tags: ["Marketing", "Copywriting", "Content", "Sales"],
    website: "https://www.copy.ai",
    features: [
      "90+ copywriting tools",
      "Team collaboration",
      "Workflow automation",
      "Multi-language support",
      "Brand voice"
    ],
    screenshots: [
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=800&h=600&fit=crop"
    ],
    pros: [
      "Many templates",
      "Easy to use",
      "Good free tier",
      "Fast generation"
    ],
    cons: [
      "Quality varies",
      "Needs editing",
      "Limited customization on free plan"
    ],
    lastUpdated: "2025-12-07"
  }
];

export function getToolById(id: string): Tool | undefined {
  return mockTools.find(tool => tool.id === id);
}

export function getRelatedTools(toolId: string, category: string, limit: number = 3): Tool[] {
  return mockTools
    .filter(tool => tool.id !== toolId && tool.category === category)
    .slice(0, limit);
}
