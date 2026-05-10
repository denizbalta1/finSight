import { useMemo } from "react";
import type { CleanedRetailRow } from "../types";

type CountrySalesTableProps = {
  data: CleanedRetailRow[];
};

type CountrySalesSummary = {
  Country: string;
  Orders: number;
  Revenue: number;
  Quantity: number;
};

type CountrySalesAccumulator = {
  Country: string;
  Orders: Set<string>;
  Revenue: number;
  Quantity: number;
};

function CountrySalesTable({ data }: CountrySalesTableProps) {
  const countrySales = useMemo<CountrySalesSummary[]>(() => {
    const countryMap: Record<string, CountrySalesAccumulator> = {};

    data
      .filter((row) => !row.IsCancellation)
      .forEach((row) => {
        if (!countryMap[row.Country]) {
          countryMap[row.Country] = {
            Country: row.Country,
            Orders: new Set<string>(),
            Revenue: 0,
            Quantity: 0,
          };
        }

        countryMap[row.Country].Orders.add(row.InvoiceNo);
        countryMap[row.Country].Revenue += row.Revenue;
        countryMap[row.Country].Quantity += row.Quantity;
      });

    return Object.values(countryMap)
      .map((country) => ({
        Country: country.Country,
        Orders: country.Orders.size,
        Revenue: country.Revenue,
        Quantity: country.Quantity,
      }))
      .sort((a, b) => b.Revenue - a.Revenue);
  }, [data]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Sales by Country</h2>

      <p className="mt-1 text-sm text-slate-500">
        Geographical sales performance.
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-3 pr-4 font-medium">Country</th>
              <th className="py-3 pr-4 font-medium">Orders</th>
              <th className="py-3 pr-4 font-medium">Quantity</th>
              <th className="py-3 pr-4 font-medium">Revenue</th>
            </tr>
          </thead>

          <tbody>
            {countrySales.map((country) => (
              <tr key={country.Country} className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">{country.Country}</td>
                <td className="py-3 pr-4">{country.Orders}</td>
                <td className="py-3 pr-4">{country.Quantity}</td>
                <td className="py-3 pr-4">£{country.Revenue.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CountrySalesTable;
