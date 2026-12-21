const sections = [
  { title: "About this page", body: "Placeholder text. Replace with the real description of this page." },
  { title: "Key details", body: "Placeholder text. Replace with the key facts you want to show." },
  { title: "Contact", body: "Placeholder text. Replace with the contact or owner information." },
];

export default function Page() {
  return (
    <main className="page">
      <h1>Static Info Page</h1>
      <p className="intro">
        A short introduction goes here. This is placeholder content until the real wording is provided.
      </p>
      {sections.map((s) => (
        <section className="card" key={s.title}>
          <h2>{s.title}</h2>
          <p>{s.body}</p>
        </section>
      ))}
    </main>
  );
}
