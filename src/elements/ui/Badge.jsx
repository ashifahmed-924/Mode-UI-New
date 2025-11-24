export default function Badge({ children }) {
  return (
    <span className="flex items-center justify-center px-2 py-1 gap-2 border border-bordergray bg-bg-light rounded-full text-badge font-medium text-text-primary">
      {children}
    </span>
  );
}
