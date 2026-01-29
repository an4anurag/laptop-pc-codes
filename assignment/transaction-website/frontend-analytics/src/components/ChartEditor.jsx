import React, { useState } from "react";
import { supabase } from "../api/supabaseClient";

type Point = { time: string; duration: number };

export default function ChartEditor({
  initialData,
  onClose,
  onSave
}: {
  initialData: Point[];
  onClose: () => void;
  onSave: (data: Point[]) => void;
}) {
  const [data, setData] = useState<Point[]>(initialData);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const chartKey = "call_duration_area";

  async function loadPrevious() {
    if (!email) return;
    const { data: row, error } = await supabase
      .from("user_charts")
      .select("*")
      .eq("email", email)
      .eq("chart_key", chartKey)
      .single();
    if (row && row.values) {
      setStatus("Loaded previous values. Confirm overwrite to save new ones.");
      // Optionally show previous values
    } else {
      setStatus("No previous values found; will create new record.");
    }
  }

  async function save() {
    if (!email) {
      setStatus("Please provide an email.");
      return;
    }
    setStatus("Saving...");
    const payload = { email, chart_key: chartKey, values: data };
    const { error } = await supabase.from("user_charts").upsert(payload);
    if (error) {
      setStatus("Save failed: " + error.message);
    } else {
      setStatus("Saved.");
      onSave(data);
    }
  }

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ background: "white", padding: 24, width: 640, borderRadius: 8 }}>
        <h3>Edit Call Duration Values</h3>

        <div>
          {data.map((p, i) => (
            <div key={i} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
              <input value={p.time} onChange={(e) => { const newD = [...data]; newD[i].time = e.target.value; setData(newD); }} />
              <input type="number" value={p.duration} onChange={(e) => { const newD = [...data]; newD[i].duration = Number(e.target.value); setData(newD); }} />
            </div>
          ))}
        </div>

        <div style={{ marginTop: 12 }}>
          <input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button onClick={loadPrevious} style={{ marginLeft: 8 }}>Check previous</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <button onClick={save}>Save & Apply</button>
          <button onClick={onClose} style={{ marginLeft: 8 }}>Cancel</button>
        </div>

        {status && <div style={{ marginTop: 12 }}>{status}</div>}
      </div>
    </div>
  );
}
