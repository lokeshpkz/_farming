import { NextResponse } from 'next/server';

export async function GET() {
  const storeInfo = {
    "object": "user",
    "attributes": {
      "balance": 10958,
      "cpu": 400,
      "memory": 7168,
      "disk": 7168,
      "slots": 1,
      "ports": 6,
      "backups": 3,
      "databases": 3
    }
  };

  return NextResponse.json(storeInfo);
}
