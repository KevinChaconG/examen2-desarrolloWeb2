"use client";

import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Chart from "chart.js/auto";

type ReportePie = {
  labels: string[];
  data: number[];
};

export default function promedioProductos() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartRef = useRef<Chart | null>(null);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const API_URL = "http://localhost:5000/reportes/cantidad-por-marca";

    async function cargar() {
      try {
        setCargando(true);
        setError(null);

        const resp = await axios.get<ReportePie>(API_URL);
        const { labels, data } = resp.data;

        if (!canvasRef.current) return;

        chartRef.current = new Chart(canvasRef.current, {
          type: "pie",
          data: {
            labels,
            datasets: [
              {
                label: "Cantidad por marca",
                data,
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: { display: true, position: "bottom" },
              title: {
                display: true,
                text: "Cantidad de productos por marca (brandCode)",
              },
            },
          },
        });
      } catch (err: any) {
        setError(err?.message ?? "Error cargando datos");
      } finally {
        setCargando(false);
      }
    }

    cargar();

    return () => {
      if (chartRef.current) {
        chartRef.current.destroy();
        chartRef.current = null;
      }
    };
  }, []);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: 20 }}>
      <h2 style={{ fontWeight: 800, marginBottom: 10 }}>
        Cantidad por marca
      </h2>

      {cargando && <p>Cargando gráfico...</p>}
      {error && <p style={{ color: "red" }}>Error: {error}</p>}

      <div style={{ background: "white", borderRadius: 12, padding: 16 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}
