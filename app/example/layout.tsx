export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <section>
      <div className="p-2 border">Example Layout</div>
      {children}
      <div className="p-2 border">Example Footer</div>
    </section>
  );
}