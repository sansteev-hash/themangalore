import type { Block } from "@/content/blog/types";
import { RichText } from "./rich-text";

/** Renders an article's content blocks. */
export function PostBody({ blocks }: { blocks: Block[] }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case "p":
        return (
          <p key={i}>
            <RichText text={b.text} />
          </p>
        );
      case "h2":
        return <h2 key={i}>{b.text}</h2>;
      case "h3":
        return <h3 key={i}>{b.text}</h3>;
      case "ul":
      case "ol": {
        const List = b.type;
        return (
          <List key={i}>
            {b.items.map((item, j) => (
              <li key={j}>
                <RichText text={item} />
              </li>
            ))}
          </List>
        );
      }
      case "table":
        return (
          <div className="tv-table" key={i}>
            <table>
              <caption>{b.caption}</caption>
              <thead>
                <tr>
                  {b.head.map((h, j) => (
                    <th key={j} scope="col">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, j) => (
                  <tr key={j}>
                    {row.map((cell, k) => (
                      <td key={k}>
                        <RichText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case "note":
        return (
          <p className="tv-note" key={i}>
            <RichText text={b.text} />
          </p>
        );
    }
  });
}
