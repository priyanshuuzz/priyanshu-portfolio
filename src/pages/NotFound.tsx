import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="frame not-found">
      <h1 className="page-title">Page not found</h1>
      <a href="/" className="action primary"><ArrowLeft /> Back to portfolio</a>
    </main>
  );
}
