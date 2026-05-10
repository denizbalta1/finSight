type SidebarProps<T extends string> = {
  sections: readonly T[];
  activeSection: T;
  setActiveSection: (section: T) => void;
};

function Sidebar<T extends string>({
  sections,
  activeSection,
  setActiveSection,
}: SidebarProps<T>) {
  return (
    <aside className="hidden w-64 border-r border-slate-200 bg-white px-4 py-6 lg:block">
      <div className="mb-8">
        <p className="text-xl font-bold text-slate-950">Retail Dashboard</p>
        <p className="mt-1 text-sm text-slate-500">Inventory analytics</p>
      </div>

      <nav className="space-y-1">
        {sections.map((section) => {
          const isActive = section === activeSection;

          return (
            <button
              key={section}
              type="button"
              onClick={() => setActiveSection(section)}
              className={`w-full rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              {section}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
