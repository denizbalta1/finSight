import { useMemo } from "react";
import type { CleanedRetailRow } from "../types";

type TopProductsTableProps = {
  data: CleanedRetailRow[];
};

type ProductSummary = {
  StockCode: string;
  Description: string;
  Quantity: number;
  Revenue: number;
};

function TopProductsTable({ data }: TopProductsTableProps) {
  const topProducts = useMemo<ProductSummary[]>(() => {
    const productMap: Record<string, ProductSummary> = {};

    data
      .filter((row) => !row.IsCancellation)
      .forEach((row) => {
        if (!productMap[row.StockCode]) {
          productMap[row.StockCode] = {
            StockCode: row.StockCode,
            Description: row.Description,
            Quantity: 0,
            Revenue: 0,
          };
        }

        productMap[row.StockCode].Quantity += row.Quantity;
        productMap[row.StockCode].Revenue += row.Revenue;
      });

    return Object.values(productMap)
      .sort((a, b) => b.Quantity - a.Quantity)
      .slice(0, 5);
  }, [data]);

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold">Top Products</h2>

      <p className="mt-1 text-sm text-slate-500">
        Best-selling products by quantity sold.
      </p>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="py-3 pr-4 font-medium">StockCode</th>
              <th className="py-3 pr-4 font-medium">Product</th>
              <th className="py-3 pr-4 font-medium">Quantity</th>
              <th className="py-3 pr-4 font-medium">Revenue</th>
            </tr>
          </thead>

          <tbody>
            {topProducts.map((product) => (
              <tr key={product.StockCode} className="border-b border-slate-100">
                <td className="py-3 pr-4 font-medium">{product.StockCode}</td>

                <td className="py-3 pr-4 text-slate-600">
                  {product.Description}
                </td>

                <td className="py-3 pr-4">{product.Quantity}</td>

                <td className="py-3 pr-4">£{product.Revenue.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TopProductsTable;
