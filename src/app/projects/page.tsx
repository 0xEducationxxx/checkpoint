import Image from "next/image";

export default function Projects() {
  return (
    <section className="card">
      <h1>Projects</h1>

      <Image
        src="/project1.png"
        alt="Project"
        width={600}
        height={350}
      />

      <p>Example project built with Next.js.</p>
    </section>
  );
}
