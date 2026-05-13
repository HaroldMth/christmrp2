import QuestionsIndexClient from "@/components/QuestionsIndexClient";
import { getQaQuestions } from "@/lib/api";

export const metadata = {
  title: "Questions & réponses",
  description: "Posez une question, lisez les réponses de la communauté et de l’équipe.",
};

export default async function QuestionsPage() {
  let questions = [];
  try {
    questions = await getQaQuestions();
  } catch {
    questions = [];
  }
  return <QuestionsIndexClient initialQuestions={questions} />;
}
