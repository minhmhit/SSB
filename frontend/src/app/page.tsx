import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="text-center space-y-4">
        <h1 className="text-2xl font-semibold">BusMap</h1>
        <p className="text-muted-foreground">Tiếp tục đến trang đăng nhập</p>
        <Link className="underline" href="/login">/login</Link>
      </div>
    </div>
  );
}
