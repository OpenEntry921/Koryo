import Link from "next/link";
import type { Product } from "@/data/products";
import type { Project } from "@/data/projects";
import { Media } from "./Media";
import { Arrow } from "./ui";
export function ProductCard({ product: p }: { product: Product }) {
  return (
    <Link className="product-card" href={`/products/${p.slug}/`}>
      <Media {...p.images[0]} card alt={p.images[0]?.alt || p.category} />
      <div className="card-body">
        <p className="muted">{p.subtitle}</p>
        <h3>
          {p.name}
          <Arrow />
        </h3>
      </div>
    </Link>
  );
}
export function ProjectCard({ project: p }: { project: Project }) {
  return (
    <Link className="project-card" href={`/references/${p.slug}/`}>
      <Media
        {...p.images[0]}
        card
        alt={p.images[0]?.alt || "현장 전경"}
        kind="project"
      />
      <div className="card-body">
        <p className="eyebrow">
          {p.status === "example" ? "적용 환경 예시 · AI" : p.location}
        </p>
        <h3>
          {p.name}
          <Arrow />
        </h3>
        <p className="muted">{p.description}</p>
      </div>
    </Link>
  );
}
