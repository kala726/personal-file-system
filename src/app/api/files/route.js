import { connectDB } from "../../../lib/mongodb";
import File from "../../../models/File";
import { NextResponse } from "next/server";

// POST method eka: Data save kireema sandaha
export async function POST(req) {
  try {
    // 1. Database ekata connect wenna
    await connectDB();

    // 2. Request eken ena data ganna
    const { title, description, category } = await req.json();

    // 3. Aluth record ekak MongoDB wala hadanna
    const newFile = await File.create({
      title,
      description,
      category,
    });

    // 4. Success message ekak yawanna
    return NextResponse.json(
      { message: "Save Una!", data: newFile },
      { status: 201 }
    );
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json(
      { message: "Wade upset", error: error.message },
      { status: 500 }
    );
  }
}

// GET method eka: Save karapu data balaganna (optional)
export async function GET() {
  try {
    await connectDB();
    const files = await File.find({});
    return NextResponse.json(files);
  } catch (error) {
    return NextResponse.json(
      { message: "Data ganna bari una", error: error.message },
      { status: 500 }
    );
  }
}