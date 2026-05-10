import { useMemo } from "react";
import TopProductsTable from "./TopProductsTable";
import CountrySalesTable from "./CountrySalesTable";
import MetricCard from "./MetricCard";
import type { CleanedRetailRow, RetailRow } from "../types";

type InventoryManagementProps = {
  data: RetailRow[];
  activeSection: string;
};

type DashboardStats = {
  totalRevenue: number;
  totalOrders: number;
  totalProducts: number;
  cancelledOrders: number;
};

function InventoryManagement({
  data,
  activeSection,
}: InventoryManagementProps) {
  const cleanedData = useMemo<CleanedRetailRow[]>(() => {
    return data.map((row) => {
      const quantity = Number(row.Quantity) || 0;
      const unitPrice = Number(row.UnitPrice) || 0;

      return {
        ...row,
        Quantity: quantity,
        UnitPrice: unitPrice,
        Revenue: quantity * unitPrice,
        IsCancellation: String(row.InvoiceNo).toLowerCase().startsWith("c"),
      };
    });
  }, [data]);

  const dashboardStats = useMemo<DashboardStats>(() => {
    const validSales = cleanedData.filter((row) => !row.IsCancellation);

    const totalRevenue = validSales.reduce((sum, row) => {
      return sum + row.Revenue;
    }, 0);

    const totalOrders = new Set(validSales.map((row) => row.InvoiceNo)).size;
    const totalProducts = new Set(validSales.map((row) => row.StockCode)).size;

    const cancelledOrders = cleanedData.filter((row) => {
      return row.IsCancellation;
    }).length;

    return {
      totalRevenue,
      totalOrders,
      totalProducts,
      cancelledOrders,
    };
  }, [cleanedData]);

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="mb-6">
        <p className="text-sm font-medium text-slate-500">
          Online Retail Dashboard
        </p>

        <h1 className="mt-1 text-3xl font-bold">{activeSection}</h1>

        <p className="mt-2 max-w-3xl text-sm text-slate-600">
          Starter dashboard for online retail sales, product behavior,
          country-level demand, customer segmentation, and cancellation
          analysis.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          title="Total Revenue"
          value={`£${dashboardStats.totalRevenue.toFixed(2)}`}
          description="Excludes cancelled invoices"
        />

        <MetricCard
          title="Total Orders"
          value={dashboardStats.totalOrders}
          description="Unique invoice count"
        />

        <MetricCard
          title="Unique Products"
          value={dashboardStats.totalProducts}
          description="Based on StockCode"
        />

        <MetricCard
          title="Cancelled Rows"
          value={dashboardStats.cancelledOrders}
          description="Invoices starting with C"
        />
      </div>

      <TopProductsTable data={cleanedData} />
      <CountrySalesTable data={cleanedData} />
    </div>
  );
}

export default InventoryManagement;
