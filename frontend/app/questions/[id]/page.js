import QuestionDetailClient from "./QuestionDetailClient";

export async function generateMetadata({ params }) {
  return { title: "Question" };
}

export default function QuestionDetailPage({ params }) {
  return <QuestionDetailClient id={params.id} />;
}
