import { questions } from "@/portfolio";
export default function VisionSection() {
  return (
    <section className="frame band split faq" id="questions">
      <div>
        <h2>
          Questions<em>?</em>
        </h2>
        <div className="coffee" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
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
