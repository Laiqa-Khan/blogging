import Link from "next/link";

interface Post {
  id: number;
  title: string;
  content: string;
}

const posts: Post[] = [
  { id: 1, title: "Getting Started with Next.js", content: "Learn the basics of Next.js." },
  { id: 2, title: "Understanding SSR and SSG", content: "What makes Next.js powerful." },
];

export default function BlogPage() {
  return (
    <div>
      <h1>📝 Blog Posts</h1>
      <ul>
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/blog/${post.id}`}>{post.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
