import PostEditor from "@/components/PostEditor";

export default function EditPostPage({ params }) {
  return <PostEditor mode="edit" postId={params.id} />;
}
