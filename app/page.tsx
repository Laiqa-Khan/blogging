// app/page.tsx
import Link from "next/link";

export default function Home() {
  return (
    <div>
      <h1>Welcome to My Blog 🧠</h1>
      <p>Explore our latest posts below!</p>

      <Link href="/blog">
        <button style={{ marginTop: "10px" }}>Go to Blog</button>
      </Link>
    </div>
  );
}
