import Image from "next/image";

export default function Home() {
  return (
    <main className="container">
      <div className="header">
        <img src="/assets/header_1200px.jpg" alt="Idea Frame Header" />
      </div>

      <div className="prompt">
        Bringing your ideas to light.
        <br />
        What's your IF?
      </div>
    </main>
  );
}