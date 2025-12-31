"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

export default function ThankYouPage() {
  const params = useSearchParams();
  const sessionId = params.get("session_id");
  const [session, setSession] = useState<any>(null);

  useEffect(() => {
    async function load() {
      if (!sessionId) return;

      const res = await fetch(`/api/stripe/session?session_id=${sessionId}`);
      const data = await res.json();
      setSession(data);
    }
    load();
  }, [sessionId]);

  if (!session) return <p>Loading...</p>;

  return (
    <div className="mx-auto max-w-2xl py-10">
      <h1 className="text-2xl font-semibold">Payment Successful!</h1>
      <p className="mt-2 text-zinc-900">
        Payment ID: {session.id}
      </p>
      <p className="mt-2 text-zinc-900">
        Amount Paid: ${(session.amount_total / 100).toFixed(2)}
      </p>
    </div>
  );
}