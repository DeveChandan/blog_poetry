import { type NextRequest, NextResponse } from "next/server"
import { revalidatePath } from "next/cache"
import { connectDB } from "@/lib/db"
import { getSession } from "@/lib/session"
import { parseCreatorFields } from "@/lib/creator-fields"

export const dynamic = "force-dynamic"

export async function GET() {
  try {
    const db = await connectDB()
    const creators = await db
      .collection("creators")
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray()

    const serialized = creators.map((c) => ({
      ...c,
      _id: c._id.toString(),
    }))

    return NextResponse.json(serialized)
  } catch (error) {
    console.error("Failed to fetch creators:", error)
    return NextResponse.json({ error: "Failed to fetch creators" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getSession()
    if (!session || !session.isAdmin) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 403 })
    }

    const body = await request.json().catch(() => null)
    const { fields, error } = parseCreatorFields(body, { partial: false })
    if (error) {
      return NextResponse.json({ error }, { status: 400 })
    }

    const db = await connectDB()

    const result = await db.collection("creators").insertOne({
      ...fields,
      createdAt: new Date(),
      updatedAt: new Date(),
    })

    revalidatePath("/literature-club")

    return NextResponse.json(
      { message: "Creator added", id: result.insertedId.toString() },
      { status: 201 }
    )
  } catch (error) {
    console.error("Failed to create creator:", error)
    return NextResponse.json({ error: "Failed to create creator" }, { status: 500 })
  }
}
