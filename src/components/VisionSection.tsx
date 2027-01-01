import { collect, useCollection } from "@/collection";
import { questions } from "@/portfolio";
export default function VisionSection() {
  const items = useCollection();
  return (
    <section className="frame band split faq" id="questions">
      <div>
        <h2>
          Questions<em>?</em>
        </h2>
        <button
          className="coffee"
          aria-label="Take a coffee break"
          aria-pressed={items.includes("coffee")}
          onClick={() => collect("coffee")}
        >
          <i />
          <i />
          <i />
        </button>
        {items.includes("coffee") && (
          <span className="coffee-note" role="status">
            Coffee collected!
          </span>
        )}
      </div>
      <div data-reveal className="questions">
        {questions.map(([question, answer]) => (
          <details key={question}>
            <summary>
              {question}
              <span aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
