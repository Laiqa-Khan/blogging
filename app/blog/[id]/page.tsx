// app/blog/[id]/page.tsx
export const dynamic = "force-dynamic";

interface Post {
  id: number;
  title: string;
  content: string;
}

const posts: Post[] = [
  { id: 1, title: "Getting Started with Next.js", content: "Learn the basics of Next.js." },
  { id: 2, title: "Understanding SSR and SSG", content: "What makes Next.js powerful." },
];

interface BlogDetailProps {
  params: { id: string };
}

export default async function BlogDetail({ params }: BlogDetailProps) {
    console.log('params>>>', params)
    const {id} = params;
    console.log("id>>>",id);
  const postId = parseInt(params.id, 10);
  console.log('postId',postId)
  const post = posts.find((p) => p.id === postId);

  if (!post) return <h1>404 - Post Not Found</h1>;

  return (
    <div>
      <h1>{post?.title}</h1>
      <p>{post?.content}</p>
      <a href="/blog" style={{ color: "blue" }}>← Back to Blog</a>
    </div>
  );
}
