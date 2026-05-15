import { Leaf } from "lucide-react";

type AgroBrandProps = {
  compact?: boolean;
  subtitle?: string;
};

export function AgroBrand({ compact = false, subtitle }: AgroBrandProps) {
  return (
    <div className={`agro-brand ${compact ? "compact" : ""}`}>
      <div className="agro-brand-icon">
        <Leaf aria-hidden="true" />
      </div>
      <div className="agro-brand-copy">
        <h1>
          AgroConnect<span>AI</span>
        </h1>
        {subtitle ? <small>{subtitle}</small> : null}
      </div>
    </div>
  );
}
