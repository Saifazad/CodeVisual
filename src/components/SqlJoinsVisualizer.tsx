"use client";

import React, { useMemo, useState } from "react";
import { Database } from "lucide-react";

type JoinType = "INNER" | "LEFT" | "RIGHT";

const USERS = [
  { id: 1, name: "Aarav" },
  { id: 2, name: "Meera" },
  { id: 3, name: "Kabir" },
];

const ORDERS = [
  { orderId: 101, userId: 1, amount: 499 },
  { orderId: 102, userId: 1, amount: 250 },
  { orderId: 103, userId: 4, amount: 899 },
];

export function SqlJoinsVisualizer() {
  const [joinType, setJoinType] = useState<JoinType>("LEFT");

  const joinedRows = useMemo(() => {
    const rows: Array<{
      userId: number | null;
      name: string | null;
      orderId: number | null;
      amount: number | null;
    }> = [];

    if (joinType === "INNER") {
      for (const u of USERS) {
        for (const o of ORDERS) {
          if (u.id === o.userId) {
            rows.push({
              userId: u.id,
              name: u.name,
              orderId: o.orderId,
              amount: o.amount,
            });
          }
        }
      }
      return rows;
    }

    if (joinType === "LEFT") {
      for (const u of USERS) {
        const matches = ORDERS.filter((o) => o.userId === u.id);
        if (matches.length === 0) {
          rows.push({
            userId: u.id,
            name: u.name,
            orderId: null,
            amount: null,
          });
        } else {
          for (const o of matches) {
            rows.push({
              userId: u.id,
              name: u.name,
              orderId: o.orderId,
              amount: o.amount,
            });
          }
        }
      }
      return rows;
    }

    // RIGHT JOIN
    for (const o of ORDERS) {
      const match = USERS.find((u) => u.id === o.userId);
      rows.push({
        userId: match ? match.id : null,
        name: match ? match.name : null,
        orderId: o.orderId,
        amount: o.amount,
      });
    }
    return rows;
  }, [joinType]);

  return (
    <section className="cv-card p-5 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Database className="w-4 h-4 text-amber-600" />
          <h2 className="text-sm font-semibold text-zinc-950">
            Interactive SQL Row-Matching Join Visualizer
          </h2>
        </div>

        <div className="flex items-center gap-1.5 rounded-xl bg-zinc-100 border border-zinc-200 p-1">
          {(["INNER", "LEFT", "RIGHT"] as JoinType[]).map((jt) => (
            <button
              key={jt}
              type="button"
              onClick={() => setJoinType(jt)}
              className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold transition ${
                joinType === jt
                  ? "bg-zinc-950 text-white"
                  : "text-zinc-600 hover:text-zinc-950"
              }`}
            >
              {jt} JOIN
            </button>
          ))}
        </div>
      </div>

      {/* Input Tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 space-y-2">
          <div className="text-zinc-900 font-semibold">users (Left Table)</div>
          {USERS.map((u) => (
            <div
              key={u.id}
              className="flex justify-between px-2.5 py-1.5 rounded bg-white border border-zinc-200"
            >
              <span className="text-zinc-500">id={u.id}</span>
              <span className="text-zinc-950 font-medium">{u.name}</span>
            </div>
          ))}
        </div>

        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3.5 space-y-2">
          <div className="text-emerald-700 font-semibold">
            orders (Right Table)
          </div>
          {ORDERS.map((o) => (
            <div
              key={o.orderId}
              className="flex justify-between px-2.5 py-1.5 rounded bg-white border border-zinc-200"
            >
              <span className="text-zinc-500">
                #{o.orderId} (user_id={o.userId})
              </span>
              <span className="text-zinc-950 font-medium">₹{o.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Output Result */}
      <div className="rounded-xl bg-zinc-50 border border-zinc-200 overflow-hidden">
        <div className="px-4 py-2.5 border-b border-zinc-200 bg-white flex items-center justify-between text-xs font-mono">
          <span className="text-zinc-700">
            SELECT users.name, orders.order_id, orders.amount FROM users{" "}
            <span className="text-zinc-950 font-bold">{joinType} JOIN</span>{" "}
            orders ON users.id = orders.user_id;
          </span>
          <span className="text-emerald-700 font-semibold">
            {joinedRows.length} rows
          </span>
        </div>

        <div className="divide-y divide-zinc-200 font-mono text-xs">
          {joinedRows.map((row, idx) => (
            <div
              key={idx}
              className="grid grid-cols-3 px-4 py-2.5 items-center"
            >
              <span
                className={
                  row.name
                    ? "text-zinc-950 font-medium"
                    : "text-amber-700 font-semibold"
                }
              >
                {row.name ?? "NULL"}
              </span>
              <span
                className={
                  row.orderId
                    ? "text-emerald-700 font-semibold"
                    : "text-amber-700 font-semibold"
                }
              >
                {row.orderId ? `#${row.orderId}` : "NULL"}
              </span>
              <span
                className={
                  row.amount
                    ? "text-zinc-800"
                    : "text-amber-700 font-semibold"
                }
              >
                {row.amount ? `₹${row.amount}` : "NULL"}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
