export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <section>
      <div className="p-2 border">Classwork Header</div>
      {children}
      <div className="p-2 border">Classwork Footer</div>
    </section>
  );
}
