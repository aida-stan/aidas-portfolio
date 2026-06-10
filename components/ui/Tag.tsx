export function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full border border-accent-700 px-3 py-1.5 text-xs font-medium text-gray-500">
      {children}
    </span>
  );
}
