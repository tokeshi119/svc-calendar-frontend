export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-4 text-center">
      <h1 className="text-6xl font-bold text-foreground">404</h1>

      <p className="text-lg text-muted-foreground">ページが見つかりません</p>
    </div>
  );
}
