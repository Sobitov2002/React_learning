"use client";

import Input from "@/components/[ui]/input";
import Modal from "@/components/[ui]/modal";
import { ModeToggle } from "@/components/shared/dark-mode";
import { usePost } from "@/hooks/usePosts";

export default function Home() {
  const { data, error, isLoading } = usePost();
  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>console.error(); ...</p>;

  return (
    <div className="">
      <main className="">
        <Modal />
        <ModeToggle />

        <Input label="Salom" type="password" />

        <div className="mt-4 grid grid-cols-5 gap-6">
          {data.map((post: any) => (
            <div key={post.id} className="p-2 border rounded-2xl">
              <h2 className="font-bold">{post.title}</h2>
              <p className="mt-4 italic">{post.body}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
