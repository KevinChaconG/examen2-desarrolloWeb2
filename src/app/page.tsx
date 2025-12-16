import Link from "next/link";

export default function Home() {
  return (
    <div>
    <main>
      <h1>Reportes</h1>

      <ul>
        <li>
          <Link href="/cantidadProductos">
            Gráfico Lineal: Promedio por categoría
          </Link>
        </li>

        <li>
          <Link href="/promedioProductos">
            Pie Chart: Cantidad por marca
          </Link>
        </li>
      </ul>
    </main>
    </div>
  );
}
