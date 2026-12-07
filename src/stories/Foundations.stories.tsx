import { useState, type CSSProperties } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import tokens from "../../tokens/tokens.resolved.json";
import { Icon } from "../react/icons/Icon";
import { iconNames } from "../react/icons/iconData";
import { textVariants, type TextVariant } from "../react/components/Text";

const meta = {
  title: "Foundations",
  parameters: { layout: "padded", controls: { disable: true } },
  tags: ["!autodocs"],
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const all = tokens as Record<string, string | number>;
const isColor = (v: string | number) => typeof v === "string" && /^#[0-9a-f]{3,8}$/i.test(v);

function group(prefixes: string[]) {
  return Object.entries(all).filter(([k, v]) => isColor(v) && prefixes.some((p) => k.startsWith(`--nx-${p}`)));
}

const colorGroups: Array<[string, string, string[]]> = [
  ["Clinical Blue", "Primary brand scale", ["color-clinical-blue-"]],
  ["Care Green", "Accent and success scale", ["color-care-green-"]],
  ["Deep Night", "Text and dark surfaces", ["color-deep-night-"]],
  ["Light", "Neutrals", ["color-light-"]],
  ["Surface", "Backgrounds. Use these, not the scales above, in components.", ["surface-"]],
  ["Text", "Foreground colors", ["text-"]],
  ["Action", "Interactive elements", ["action-"]],
  ["Border", "Lines and focus", ["border-"]],
  ["Status", "Feedback colors", ["critical-", "warning-", "success-", "informational-", "toast-"]],
];

const h2: CSSProperties = { margin: "32px 0 4px" };

function Swatch({ name, value }: { name: string; value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      title="Copy var()"
      onClick={() => {
        navigator.clipboard?.writeText(`var(${name})`);
        setCopied(true);
        setTimeout(() => setCopied(false), 1200);
      }}
      style={{
        display: "flex", flexDirection: "column", gap: 8, padding: 0, border: 0, background: "none",
        textAlign: "left", cursor: "pointer", font: "inherit", color: "inherit",
      }}
    >
      <span
        style={{
          width: "100%", height: 56, borderRadius: "var(--nx-radius-md)", background: value,
          boxShadow: "inset 0 0 0 1px var(--nx-border-hairline)",
        }}
      />
      <span className="nx-body-b3" style={{ wordBreak: "break-all" }}>
        {copied ? "Copied!" : name.replace("--nx-", "")}
      </span>
      <span className="nx-body-b3" style={{ color: "var(--nx-text-subtle)" }}>{value}</span>
    </button>
  );
}

export const Colors: Story = {
  render: () => (
    <div>
      <h1 className="nx-heading-h2" style={{ margin: 0 }}>Colors</h1>
      <p className="nx-body-b2" style={{ color: "var(--nx-text-subtle)" }}>
        Click a swatch to copy its <code>var(--nx-…)</code>. Prefer the semantic tokens (Surface, Text, Action,
        Border, Status) over the raw scales.
      </p>
      {colorGroups.map(([title, hint, prefixes]) => (
        <section key={title}>
          <h2 className="nx-heading-h4" style={h2}>{title}</h2>
          <p className="nx-body-b3" style={{ margin: "0 0 12px", color: "var(--nx-text-subtle)" }}>{hint}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 16 }}>
            {group(prefixes).map(([name, value]) => (
              <Swatch key={name} name={name} value={String(value)} />
            ))}
          </div>
        </section>
      ))}
    </div>
  ),
};

export const Typography: Story = {
  render: () => (
    <div>
      <h1 className="nx-heading-h2" style={{ margin: 0 }}>Typography</h1>
      <p className="nx-body-b2" style={{ color: "var(--nx-text-subtle)" }}>
        Headings and buttons use Albert Sans; body, labels and inputs use Lato. Use{" "}
        <code>{"<Text variant=\"heading-h3\">"}</code> or the class name.
      </p>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {(Object.keys(textVariants) as TextVariant[]).map((v) => (
          <div
            key={v}
            style={{
              display: "grid", gridTemplateColumns: "180px 1fr", gap: 24, alignItems: "baseline",
              padding: "16px 0", borderBottom: "1px solid var(--nx-border-default)",
            }}
          >
            <div>
              <div className="nx-body-highlight">{v}</div>
              <code className="nx-body-b3" style={{ color: "var(--nx-text-subtle)" }}>.{textVariants[v]}</code>
            </div>
            <div className={textVariants[v]} style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Book your next appointment
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
};

export const Icons: Story = {
  render: function Render() {
    const [query, setQuery] = useState("");
    const [copied, setCopied] = useState<string | null>(null);
    const shown = iconNames.filter((n) => n.includes(query.trim().toLowerCase()));
    return (
      <div>
        <h1 className="nx-heading-h2" style={{ margin: 0 }}>Icons</h1>
        <p className="nx-body-b2" style={{ color: "var(--nx-text-subtle)" }}>
          {iconNames.length} icons on a 20px grid. They take the parent’s text color. Click one to copy{" "}
          <code>{"<Icon name=\"…\" />"}</code>.
        </p>
        <input
          className="nx-field__input"
          placeholder="Filter icons"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{
            height: 40, maxWidth: 320, padding: "0 12px", marginBottom: 24,
            border: "1px solid var(--nx-border-input)", borderRadius: "var(--nx-radius-md)",
          }}
        />
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))", gap: 12 }}>
          {shown.map((name) => (
            <button
              key={name}
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(`<Icon name="${name}" />`);
                setCopied(name);
                setTimeout(() => setCopied(null), 1200);
              }}
              style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 12, padding: "20px 8px",
                background: "var(--nx-surface-default)", border: "1px solid var(--nx-border-hairline)",
                borderRadius: "var(--nx-radius-md)", cursor: "pointer", color: "var(--nx-text-heading)",
              }}
            >
              <Icon name={name} size="lg" />
              <span className="nx-body-b3">{copied === name ? "Copied!" : name}</span>
            </button>
          ))}
        </div>
      </div>
    );
  },
};
