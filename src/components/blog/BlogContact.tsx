import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export function BlogContact({ message }: { message: string }) {
  return (
    <div className="mt-8 rounded-2xl border border-gray-100 bg-white shadow-sm p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <p className="text-gray-700 leading-relaxed">{message}</p>
      <div className="flex flex-col sm:flex-row gap-2 shrink-0">
        <Button asChild size="sm">
          <Link to="/randevu">Randevu Al</Link>
        </Button>
        <Button asChild size="sm" variant="outline">
          <Link to="/iletisim">İletişim</Link>
        </Button>
      </div>
    </div>
  );
}
