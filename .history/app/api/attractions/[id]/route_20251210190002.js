import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";

export async function GET(request, { params }) {
  const { id } = params;

  const promisePool = mysqlPool.promise();
  const [rows] = await promisePool.query(
    "SELECT * FROM attractions WHERE id = ?",
    [id]
  );

  if (rows.length === 0) {
    return NextResponse.json(
      { message: `Item with id ${id} not found` },
      { status: 404 }
    );
  }

  return NextResponse.json(rows[0]);
}
