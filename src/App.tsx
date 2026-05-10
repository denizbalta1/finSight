import { useState } from "react";
import Sidebar from "./components/Sidebar";
import InventoryManagement from "./components/InventoryManagement";
import type { RetailRow } from "./types";

const sections = ["Inventory Management"] as const;

type Section = (typeof sections)[number];

function App() {
  const [activeSection, setActiveSection] = useState<Section>(
    "Inventory Management",
  );

  const sampleData: RetailRow[] = [
    {
      InvoiceNo: "536365",
      StockCode: "85123A",
      Description: "WHITE HANGING HEART T-LIGHT HOLDER",
      Quantity: 6,
      InvoiceDate: "2010-12-01 08:26:00",
      UnitPrice: 2.55,
      Country: "United Kingdom",
      CustomerID: 17850,
    },
    {
      InvoiceNo: "536366",
      StockCode: "71053",
      Description: "WHITE METAL LANTERN",
      Quantity: 6,
      InvoiceDate: "2010-12-01 08:28:00",
      UnitPrice: 3.39,
      Country: "United Kingdom",
      CustomerID: 17850,
    },
    {
      InvoiceNo: "C536367",
      StockCode: "84406B",
      Description: "CREAM CUPID HEARTS COAT HANGER",
      Quantity: -2,
      InvoiceDate: "2010-12-01 08:34:00",
      UnitPrice: 2.75,
      Country: "France",
      CustomerID: 12583,
    },
    {
      InvoiceNo: "536368",
      StockCode: "84029G",
      Description: "KNITTED UNION FLAG HOT WATER BOTTLE",
      Quantity: 12,
      InvoiceDate: "2010-12-02 09:15:00",
      UnitPrice: 3.39,
      Country: "Germany",
      CustomerID: 13047,
    },
    {
      InvoiceNo: "536369",
      StockCode: "22752",
      Description: "SET 7 BABUSHKA NESTING BOXES",
      Quantity: 8,
      InvoiceDate: "2010-12-02 10:12:00",
      UnitPrice: 7.65,
      Country: "Netherlands",
      CustomerID: 18144,
    },
  ];

  return (
    <div className="flex min-h-screen bg-slate-100 text-slate-950">
      <Sidebar
        sections={sections}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main className="flex-1 overflow-y-auto p-6">
        <section className="mt-6">
          {activeSection === "Inventory Management" && (
            <InventoryManagement
              data={sampleData}
              activeSection={activeSection}
            />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;