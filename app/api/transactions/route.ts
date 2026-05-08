import { NextResponse } from "next/server";

export async function GET() {
  const mockTransactions = [
    { id: "1", name: "Netflix", amount: 15.99, type: "EXPENSE", date: new Date().toISOString() },
    { id: "2", name: "Salary", amount: 5000, type: "INCOME", date: new Date().toISOString() },
    { id: "3", name: "Uber", amount: 24.50, type: "EXPENSE", date: new Date().toISOString() },
  ];

  return NextResponse.json({ transactions: mockTransactions }, { status: 200 });
}

export async function POST(req: Request) {
  try {
    const data = await req.json();
    return NextResponse.json({ message: "Transaction created successfully", data }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 });
  }
}
