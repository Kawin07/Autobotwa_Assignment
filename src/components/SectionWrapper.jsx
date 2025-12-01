export default function SectionWrapper({ title, children, id }) {
  return (
    <section id={id} className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        {title ? <h2 className="text-3xl font-bold text-white mb-6">{title}</h2> : null}
        {children}
      </div>
    </section>
  );
}
