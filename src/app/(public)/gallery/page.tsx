import Link from "next/link";
import styles from "./gallery.module.css";
import GalleryGrid from "@/components/GalleryGrid";
import { db } from "@/db";
import { galleryItems } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { BRANCHES, getBranchById, SCHOOL_NAME } from "@/lib/branches";

export const revalidate = 0; // always fresh from DB

export default async function GalleryPage({
  searchParams,
}: {
  searchParams: Promise<{ branch?: string }>;
}) {
  const { branch } = await searchParams;
  const activeBranch = getBranchById(branch);

  let items: any[] = [];
  let errorMsg = "";
  try {
    items = activeBranch
      ? await db
          .select()
          .from(galleryItems)
          .where(eq(galleryItems.branch, activeBranch.id))
          .orderBy(desc(galleryItems.createdAt))
      : await db.select().from(galleryItems).orderBy(desc(galleryItems.createdAt));
  } catch (err: any) {
    errorMsg = err.message || String(err);
  }

  const mappedItems = items.map((item) => ({
    id: item.id,
    title: item.title,
    type: item.type as "photo" | "video",
    url: item.cloudinaryUrl,
    thumbnailUrl: item.thumbnailUrl ?? undefined,
    category: item.category ?? "General",
  }));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          {activeBranch ? `${activeBranch.shortName} Branch Gallery` : "School Gallery"}
        </h1>
        <p className={styles.subtitle}>
          {activeBranch
            ? `${SCHOOL_NAME} — ${activeBranch.address}`
            : `Glimpses of life at ${SCHOOL_NAME}`}
        </p>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap", marginTop: "20px" }}>
          <Link
            href="/gallery"
            style={{
              padding: "8px 18px",
              borderRadius: "50px",
              fontWeight: 600,
              fontSize: "0.9rem",
              textDecoration: "none",
              background: !activeBranch ? "#1A4731" : "rgba(26,71,49,0.08)",
              color: !activeBranch ? "#ffffff" : "#1A4731",
            }}
          >
            All Branches
          </Link>
          {BRANCHES.map((b) => {
            const isSelected = activeBranch?.id === b.id;
            return (
              <Link
                key={b.id}
                href={`/gallery?branch=${b.id}`}
                style={{
                  padding: "8px 18px",
                  borderRadius: "50px",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  background: isSelected ? "#1A4731" : "rgba(26,71,49,0.08)",
                  color: isSelected ? "#ffffff" : "#1A4731",
                }}
              >
                {b.name}
              </Link>
            );
          })}
        </div>
      </div>

      {errorMsg ? (
        <div className={styles.gridWrap}>
          <div className={styles.emptyState} style={{ color: "red" }}>
            <p>Database Error: {errorMsg}</p>
          </div>
        </div>
      ) : mappedItems.length === 0 ? (
        <div className={styles.gridWrap}>
          <div className={styles.emptyState}>
            <p>
              {activeBranch
                ? `No media uploaded yet for ${activeBranch.address}. Check back soon! 📸`
                : "No media uploaded yet. Check back soon! 📸"}
            </p>
          </div>
        </div>
      ) : (
        <div className={styles.gridWrap}>
          <GalleryGrid items={mappedItems} />
        </div>
      )}
    </div>
  );
}
