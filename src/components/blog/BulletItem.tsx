// Veride "- " ile başlayan liste maddelerini, metne dokunmadan noktalı liste olarak gösterir.
export function BulletItem({ text }: { text: string }) {
  return (
    <li className="relative pl-5 before:absolute before:left-0.5 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-teal-500">
      {text.replace(/^-\s*/, "")}
    </li>
  );
}
