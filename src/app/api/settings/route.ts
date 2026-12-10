import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { siteSettings } from "@/db/schema";
import { sql } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const settings = await db.select().from(siteSettings);
    return NextResponse.json({ success: true, settings });
  } catch (error) {
    console.error("Failed to fetch settings:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { settings } = await request.json();

    if (!Array.isArray(settings)) {
      return NextResponse.json({ error: "Invalid data format" }, { status: 400 });
    }

    const validSettings = settings
      .filter((item): item is { key: string; value?: unknown } => Boolean(item && typeof item.key === "string" && item.key.trim()))
      .map((item) => ({
        key: item.key.trim(),
        value: item.value == null ? "" : String(item.value),
        updatedAt: new Date(),
      }));

    if (validSettings.length > 0) {
      await db
        .insert(siteSettings)
        .values(validSettings)
        .onConflictDoUpdate({
          target: siteSettings.key,
          set: {
            value: sql`excluded.value`,
            updatedAt: new Date(),
          },
        });
    }

    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/gallery");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Failed to save settings:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

