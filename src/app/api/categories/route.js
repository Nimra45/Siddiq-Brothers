import clientPromise from "../../../lib/mongo";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("siddique_brothers");

    const categories = await db.collection("categories").find({}).toArray();

    return new Response(JSON.stringify(categories), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error(error);
    return new Response(
      JSON.stringify({ error: "Failed to fetch categories" }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}
