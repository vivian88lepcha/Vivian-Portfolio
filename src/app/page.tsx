import { Contact, Experience, Hero, Projects, Skills } from "@/components/sections";

// Sections render on the server, so the page is static by default. Revalidate
// hourly so Studio edits appear without a redeploy.
export const revalidate = 3600;

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
