import { useState, type FormEvent, type CSSProperties } from "react"
import { addPropertyControls, ControlType } from "framer"

// Car faces LEFT. Top of the drawing = passenger (right) side, bottom = driver (left) side.
// Generated from blueprint/car-top-parts.svg — keep both in sync.
const VIEWBOX = "40 30 920 380"
const BODY = "M 140 80 L 860 78 Q 925 82 932 150 L 932 290 Q 925 358 860 362 L 140 360 Q 72 352 68 280 L 68 160 Q 72 88 140 80 Z"
const DECOR: string[] = [
    "M 190 64 H 280 V 78 H 190 Z",
    "M 730 64 H 820 V 78 H 730 Z",
    "M 190 362 H 280 V 376 H 190 Z",
    "M 730 362 H 820 V 376 H 730 Z",
    "M 352 80 L 372 52 L 392 52 L 386 80 Z",
    "M 352 360 L 372 388 L 392 388 L 386 360 Z",
]
const DETAILS: string[] = [
    "M 150 170 Q 230 158 330 160",
    "M 150 270 Q 230 282 330 280",
]
const PARTS: { id: string; label: string; d: string }[] = [
    { id: "front-bumper", label: "Front Bumper", d: "M 60 60 H 130 V 380 H 60 Z" },
    { id: "rear-bumper", label: "Rear Bumper", d: "M 870 60 H 940 V 380 H 870 Z" },
    { id: "fender-fr", label: "Front Right Fender", d: "M 100 60 H 340 V 140 H 100 Z" },
    { id: "door-fr", label: "Front Right Door", d: "M 340 60 H 540 V 140 H 340 Z" },
    { id: "door-rr", label: "Rear Right Door", d: "M 540 60 H 720 V 140 H 540 Z" },
    { id: "quarter-rr", label: "Rear Right Quarter Panel", d: "M 720 60 H 900 V 140 H 720 Z" },
    { id: "fender-fl", label: "Front Left Fender", d: "M 100 300 H 340 V 380 H 100 Z" },
    { id: "door-fl", label: "Front Left Door", d: "M 340 300 H 540 V 380 H 340 Z" },
    { id: "door-rl", label: "Rear Left Door", d: "M 540 300 H 720 V 380 H 540 Z" },
    { id: "quarter-rl", label: "Rear Left Quarter Panel", d: "M 720 300 H 900 V 380 H 720 Z" },
    { id: "hood", label: "Hood", d: "M 118 142 Q 220 122 338 124 L 338 316 Q 220 318 118 298 Q 100 220 118 142 Z" },
    { id: "roof", label: "Roof", d: "M 338 124 L 706 124 L 706 316 L 338 316 Z" },
    { id: "trunk", label: "Trunk", d: "M 706 124 Q 800 124 878 136 Q 896 220 878 304 Q 800 316 706 316 Z" },
    { id: "windshield", label: "Windshield", d: "M 344 134 Q 392 138 438 156 Q 450 220 438 284 Q 392 302 344 306 Q 334 220 344 134 Z" },
    { id: "rear-window", label: "Rear Window", d: "M 700 136 Q 660 140 624 156 Q 614 220 624 284 Q 660 300 700 304 Q 708 220 700 136 Z" },
]

const labelOf = (id: string) => PARTS.find((p) => p.id === id)?.label ?? id

type Status = "idle" | "sending" | "sent" | "error"

interface Props {
    accent: string
    line: string
    surface: string
    text: string
    muted: string
    border: string
    heading: string
    buttonLabel: string
    successMessage: string
    formEndpoint: string
    fontFamily: string
    style?: CSSProperties
}

/**
 * Damage Selector — click damaged parts on the car, then send an estimate request.
 *
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function DamageSelector(props: Props) {
    const {
        accent, line, surface, text, muted, border,
        heading, buttonLabel, successMessage, formEndpoint, fontFamily, style,
    } = props

    const [selected, setSelected] = useState<string[]>([])
    const [hover, setHover] = useState<string | null>(null)
    const [status, setStatus] = useState<Status>("idle")

    const toggle = (id: string) =>
        setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

    async function onSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const form = e.currentTarget
        if (!formEndpoint) {
            setStatus("error")
            return
        }
        const data = new FormData(form)
        data.set("damaged_parts", selected.map(labelOf).join(", ") || "Not specified")
        setStatus("sending")
        try {
            const res = await fetch(formEndpoint, {
                method: "POST",
                body: data,
                headers: { Accept: "application/json" },
            })
            if (!res.ok) throw new Error(String(res.status))
            form.reset()
            setSelected([])
            setStatus("sent")
        } catch {
            setStatus("error")
        }
    }

    const mono = "'JetBrains Mono', 'Courier New', monospace"
    const label: CSSProperties = {
        fontFamily: mono, fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: muted,
    }
    const input: CSSProperties = {
        width: "100%", boxSizing: "border-box", background: "transparent", color: text,
        border: `1px solid ${border}`, borderRadius: 0, padding: "12px 14px",
        fontFamily, fontSize: 15, outline: "none",
    }

    return (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 40, width: "100%", color: text, fontFamily, ...style }}>
            {/* Car */}
            <div style={{ flex: "1 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={label}>
                    {hover ? labelOf(hover) : selected.length ? `${selected.length} selected` : "Tap the damaged areas"}
                </div>
                <svg viewBox={VIEWBOX} style={{ width: "100%", height: "auto", display: "block" }}>
                    <defs>
                        <clipPath id="ds-body"><path d={BODY} /></clipPath>
                    </defs>
                    <g fill="none" stroke={line} strokeWidth={2} strokeLinejoin="round">
                        {DECOR.map((d, i) => <path key={i} d={d} />)}
                    </g>
                    <g clipPath="url(#ds-body)" stroke={line} strokeWidth={1.5} strokeLinejoin="round">
                        {PARTS.map((p) => {
                            const on = selected.includes(p.id)
                            const hot = hover === p.id
                            return (
                                <g key={p.id} onClick={() => toggle(p.id)}
                                    onMouseEnter={() => setHover(p.id)} onMouseLeave={() => setHover(null)}
                                    style={{ cursor: "pointer" }}>
                                    <path d={p.d} fill={surface} />
                                    <path d={p.d} fill={accent} fillOpacity={on ? 0.9 : hot ? 0.3 : 0}
                                        style={{ transition: "fill-opacity 160ms ease" }}>
                                        <title>{p.label}</title>
                                    </path>
                                </g>
                            )
                        })}
                    </g>
                    <g fill="none" stroke={line} strokeWidth={1} opacity={0.5} pointerEvents="none">
                        {DETAILS.map((d, i) => <path key={i} d={d} />)}
                    </g>
                    <path d={BODY} fill="none" stroke={line} strokeWidth={2.5} pointerEvents="none" />
                </svg>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                    {PARTS.map((p) => {
                        const on = selected.includes(p.id)
                        return (
                            <button key={p.id} type="button" onClick={() => toggle(p.id)}
                                style={{
                                    fontFamily: mono, fontSize: 11, letterSpacing: 1, textTransform: "uppercase",
                                    padding: "8px 12px", cursor: "pointer", borderRadius: 0,
                                    border: `1px solid ${on ? accent : border}`,
                                    background: on ? accent : "transparent", color: on ? "#fff" : muted,
                                }}>
                                {p.label}
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.1 }}>{heading}</div>
                {[
                    { name: "name", ph: "Full name", req: true, type: "text" },
                    { name: "phone", ph: "Phone", req: true, type: "tel" },
                    { name: "email", ph: "Email (optional)", req: false, type: "email" },
                    { name: "vehicle", ph: "Year / Make / Model", req: false, type: "text" },
                ].map((f) => (
                    <input key={f.name} name={f.name} type={f.type} placeholder={f.ph} required={f.req} style={input} />
                ))}
                <textarea name="message" placeholder="What happened? (optional)" rows={3}
                    style={{ ...input, resize: "vertical" }} />
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />
                <div style={label}>
                    Damage: {selected.length ? selected.map(labelOf).join(", ") : "none selected"}
                </div>
                <button type="submit" disabled={status === "sending"}
                    style={{
                        background: accent, color: "#fff", border: "none", borderRadius: 0,
                        padding: "16px 20px", fontFamily, fontSize: 15, fontWeight: 700,
                        letterSpacing: 1, textTransform: "uppercase", cursor: "pointer",
                        opacity: status === "sending" ? 0.6 : 1,
                    }}>
                    {status === "sending" ? "Sending…" : buttonLabel}
                </button>
                {status === "sent" && <div style={{ ...label, color: text }}>{successMessage}</div>}
                {status === "error" && (
                    <div style={{ ...label, color: accent }}>
                        {formEndpoint ? "Something went wrong — please call us." : "Form endpoint not set."}
                    </div>
                )}
            </form>
        </div>
    )
}

addPropertyControls(DamageSelector, {
    heading: { type: ControlType.String, title: "Heading", defaultValue: "Request an Estimate" },
    buttonLabel: { type: ControlType.String, title: "Button", defaultValue: "Send My Estimate Request" },
    successMessage: {
        type: ControlType.String, title: "Success",
        defaultValue: "Thanks! We'll call you back shortly.",
    },
    formEndpoint: {
        type: ControlType.String, title: "Form Endpoint",
        placeholder: "https://formspree.io/f/xxxxxxx", defaultValue: "",
    },
    accent: { type: ControlType.Color, title: "Accent", defaultValue: "#E10600" },
    line: { type: ControlType.Color, title: "Lines", defaultValue: "#E8EEF5" },
    surface: { type: ControlType.Color, title: "Car Fill", defaultValue: "#15171A" },
    text: { type: ControlType.Color, title: "Text", defaultValue: "#FFFFFF" },
    muted: { type: ControlType.Color, title: "Muted", defaultValue: "#9AA3AD" },
    border: { type: ControlType.Color, title: "Borders", defaultValue: "rgba(232,238,245,0.25)" },
    fontFamily: { type: ControlType.String, title: "Font", defaultValue: "Inter, sans-serif" },
})
