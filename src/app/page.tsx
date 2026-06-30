import TodoApp from "@/components/TodoApp";

export default function Home() {
  return (
    <main className="min-h-screen py-12 px-4">
      <div className="max-w-lg mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
          할 일 목록
        </h1>
        <TodoApp />
      </div>
    </main>
  );
}
