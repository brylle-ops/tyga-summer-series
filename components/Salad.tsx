import type { StaticImageData } from "next/image";
import { SALAD_LIMITS, type Recipe } from "@/lib/salad";

/** The recipe boxes on the salad mission. */
export function RecipeFields() {
  return (
    <>
      <label className="recipe-field">Salad name<input name="salad_name" required maxLength={SALAD_LIMITS.name} placeholder="Mango and halloumi salad" /></label>
      <label className="recipe-field"><span>Ingredients <small>one per line</small></span><textarea name="ingredients" required rows={5} maxLength={SALAD_LIMITS.ingredients} /></label>
      <label className="recipe-field">Method<textarea name="method" required rows={6} maxLength={SALAD_LIMITS.method} /></label>
    </>
  );
}

export function RecipeNote() {
  return <p className="recipe-note">Your recipe, photo and first name may be shared in the Summer Series recipe book.</p>;
}

export function BookCover({ image }: { image?: StaticImageData }) {
  return (
    <header className="book-cover">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image?.src ?? "/img/summer-series-logo.webp"} width={image?.width ?? 900} height={image?.height ?? 1125} alt={image ? "" : "TYGA Summer Series 2026"} />
      <h1>Summer Salad Book</h1>
      <p>Favourite recipes from our members</p>
    </header>
  );
}

/** One recipe in the book. */
export function RecipeCard({ recipe, from, photo, pdf }: { recipe: Recipe; from: string; photo?: string; pdf?: string }) {
  return (
    <article className="card recipe">
      <div>
        <h2>{recipe.name}</h2>
        <p className="recipe-from">From {from}</p>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {photo && <img className="recipe-photo" src={photo} alt={recipe.name} />}
      <div className="recipe-cols">
        <section><h3>Ingredients</h3><p>{recipe.ingredients}</p></section>
        <section><h3>Method</h3><p>{recipe.method}</p></section>
      </div>
      {pdf && <div className="no-print"><a className="mini" href={pdf} download aria-label={`Download ${recipe.name} as PDF`}>Download PDF</a></div>}
    </article>
  );
}
