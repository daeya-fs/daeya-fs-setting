import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-2xl font-semibold">Daeya Setting</h1>
      <p className="text-gray-600 text-center max-w-md">
        Spring API와 연결된 UI는 Playground에서 확인할 수 있습니다.
      </p>
      <Link
        href="/playground"
        className="text-primary underline underline-offset-4 font-medium"
      >
        Playground →
      </Link>
      <Link
        href="/login"
        className="text-sm text-gray-500 hover:text-gray-800"
      >
        로그인
      </Link>
    </main>
  );
}
