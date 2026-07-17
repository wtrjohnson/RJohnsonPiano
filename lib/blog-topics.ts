export const blogTopics = [
  "Practicing",
  "Adult Students",
  "Recitals",
  "Student Accomplishments",
  "Theory",
  "Resources",
  "Teacher Notes"
] as const;

export type BlogTopic = (typeof blogTopics)[number];

type TopicPost = {
  title: string;
  excerpt: string;
  body: string;
};

const topicRules: Array<{ topic: BlogTopic; terms: string[] }> = [
  {
    topic: "Practicing",
    terms: ["practice", "practicing", "motivation", "goals", "challenge"]
  },
  {
    topic: "Adult Students",
    terms: ["adult", "musicale"]
  },
  {
    topic: "Recitals",
    terms: ["recital", "performance", "performances", "concert"]
  },
  {
    topic: "Student Accomplishments",
    terms: ["accomplishment", "accomplishments", "awards", "festival", "competition", "reflections"]
  },
  {
    topic: "Theory",
    terms: ["theory", "keyboard", "scale", "syllabus", "circle of fifths"]
  },
  {
    topic: "Resources",
    terms: ["resources", "links", "youtube", "repertoire", "music list", "playlist"]
  }
];

export function plainBlogText(input: string) {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, "\"")
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

export function inferBlogTopic(post: TopicPost): BlogTopic {
  const haystack = `${post.title} ${post.excerpt} ${plainBlogText(post.body)}`.toLowerCase();
  const match = topicRules.find((rule) => rule.terms.some((term) => haystack.includes(term)));
  return match?.topic ?? "Teacher Notes";
}
