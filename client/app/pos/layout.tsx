export default function POSLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-50 flex flex-col font-sans text-gray-900 select-none">
      {children}
    </div>
  );
}
