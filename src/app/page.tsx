import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <article>
        <section className="flex justify-center items-center h-screen max-h-240">
          <div>
            <div className="mb-4">A Builders Best Friend</div>
            <h1 className="mb-4">The Most Expressive <br />UI Library For Modern Web</h1>
            <p className="mb-8">A modern, beautifully crafted component library — pixel-perfect, <br /> fully accessible, and developer-friendly out of the box.</p>
            <div className="flex gap-4">
              <Link href="/components">
                <Button size="md">Get Started</Button>
              </Link>
              <Link href="/components">
                <Button size="md" variant="outline">View Components</Button>
              </Link>
            </div>
          </div>
        </section>
      </article>
    </main>
  )
}
