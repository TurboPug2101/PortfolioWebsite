export default function AboutAndStack() {
  return (
    <section
      id="about"
      aria-label="About and stack"
      className="border-b border-rule px-6 md:px-20 py-16 md:py-20"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
        <div>
          <p className="label-mono text-ink-dim mb-5">ABOUT</p>
          <p className="serif text-ink max-w-[560px]" style={{ fontSize: 17, lineHeight: 1.55 }}>
            B.Tech in CSE/AI&amp;ML from Manipal (CGPA 8.92). Currently a data
            engineer at Tredence working on LLM evaluation, MLflow tracing, and
            agentic data pipelines. Previously SDET at Amazon Ring and a
            data-science intern at KPMG.
          </p>
        </div>
        <div>
          <p className="label-mono text-ink-dim mb-5">STACK</p>
          <p className="serif text-ink max-w-[560px]" style={{ fontSize: 17, lineHeight: 1.55 }}>
            Python · SQL · LangChain · Transformers · ChromaDB · RAGAS · DeepEval
            · MLflow · PyTest · Databricks · Snowflake · AWS · Azure
          </p>
        </div>
      </div>
    </section>
  );
}
