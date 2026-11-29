import { useState } from "react";
import { Button } from "@/components/ui/button";
import { EditorialTitle } from "./EditorialTitle";
import { investmentGroups, perVideoPrice, type InvestmentItem } from "./investments";

export default function InvestmentSection() {
  const [activeGroup, setActiveGroup] = useState("one-time");

  return (
    <section className="editorial-investments">
      <div className="investment-container">
        <EditorialTitle word="Investimentos" />
        <div className="investment-tabs" role="tablist" aria-label="Tipos de investimento">
          {investmentGroups.map((group) => (
            <Button key={group.id} id={`investment-tab-${group.id}`} role="tab"
              aria-selected={activeGroup === group.id} aria-controls={`investment-${group.id}`}
              tabIndex={activeGroup === group.id ? 0 : -1}
              onClick={() => setActiveGroup(group.id)}
              onKeyDown={(event) => {
                const direction = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
                if (!direction && event.key !== "Home" && event.key !== "End") return;
                event.preventDefault();
                const index = investmentGroups.findIndex((entry) => entry.id === group.id);
                const nextIndex = event.key === "Home" ? 0 : event.key === "End" ? investmentGroups.length - 1 : (index + direction + investmentGroups.length) % investmentGroups.length;
                const next = investmentGroups[nextIndex];
                if (!next) return;
                setActiveGroup(next.id);
                document.getElementById(`investment-tab-${next.id}`)?.focus();
              }}>
              {group.title}
            </Button>
          ))}
        </div>
        <div className="investment-lists">
          {investmentGroups.map((group) => (
            <div key={group.id} id={`investment-${group.id}`} className="investment-panel"
              data-active={activeGroup === group.id}>
              <h3>{group.title}</h3>
              <div className="investment-card">
                <div className="investment-card-note">
                  {"note" in group && <span>{group.note}</span>}
                </div>
                <ul>
                  {group.items.map((item: InvestmentItem) => {
                    const unitPrice = perVideoPrice(item);
                    return (
                      <li key={item.label} className="investment-row">
                        <span className="investment-label">{item.label}</span>
                        <div className="investment-amount">
                          <strong>{item.price}</strong>
                          {unitPrice && <small>{unitPrice}</small>}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
