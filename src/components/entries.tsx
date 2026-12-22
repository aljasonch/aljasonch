type Entry = { title: string; org: string; dates: string; detail: string };

export default function Entries({ items }: { items: Entry[] }) {
  return (
    <div className="entries">
      {items.map((item) => (
        <article className="entry" key={item.title + item.org}>
          <h3>{item.title}</h3>
          <p className="facts">{item.dates}</p>
          <p className="entry-org">{item.org}</p>
          <p className="muted">{item.detail}</p>
        </article>
      ))}
    </div>
  );
}
