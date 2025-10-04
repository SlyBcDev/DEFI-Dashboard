import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function POST(request: Request) {
  try {
    const { address } = await request.json();

    if (!address) {
      return NextResponse.json(
        { message: "Address is required" },
        { status: 400 }
      );
    }

    const client = await clientPromise;
    const db = client.db("defi-dashboard");
    const usersCollection = db.collection("users");

    const existingUser = await usersCollection.findOne({ address });

    if (existingUser) {
      return NextResponse.json(existingUser, { status: 200 });
    } else {
      const newUser = {
        address,
        createdAt: new Date(),
      };
      await usersCollection.insertOne(newUser);
      return NextResponse.json(newUser, { status: 201 });
    }
  } catch (error) {
    console.error("Error saving user:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}