/* IMPORTEX — Tweaks panel (drives CSS vars + copy on the vanilla page) */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
    "accent": ["#0062BE", "#43ABEE"],
    "radius": 24,
    "shadows": "soft",
    "heroTitle": "Compra en USA sin complicaciones y aprovecha ofertas increíbles todos los días"
  }/*EDITMODE-END*/;
  
  const SHADOW_MAP = {
    flat:    { md: "0 6px 18px rgba(13,26,45,.06)",  lg: "0 12px 30px rgba(13,26,45,.08)" },
    soft:    { md: "0 14px 40px rgba(13,26,45,.08)", lg: "0 30px 70px rgba(13,26,45,.16)" },
    dramatic:{ md: "0 20px 54px rgba(13,26,45,.14)", lg: "0 44px 96px rgba(13,26,45,.26)" }
  };
  
  function applyTweaks(t) {
    const r = document.documentElement.style;
    if (Array.isArray(t.accent)) {
      r.setProperty("--accent", t.accent[0]);
      r.setProperty("--accent-2", t.accent[1] || t.accent[0]);
    }
    r.setProperty("--r-card", t.radius + "px");
    r.setProperty("--r-lg", (t.radius + 4) + "px");
    r.setProperty("--r-md", Math.max(8, t.radius - 8) + "px");
    const sh = SHADOW_MAP[t.shadows] || SHADOW_MAP.soft;
    r.setProperty("--sh-md", sh.md);
    r.setProperty("--sh-lg", sh.lg);
    const title = document.getElementById("hero-title");
    if (title && t.heroTitle) {
      // keep the highlight span only if the phrase is present
      const idx = t.heroTitle.indexOf("ofertas increíbles");
      if (idx >= 0) {
        title.innerHTML =
          t.heroTitle.slice(0, idx) +
          '<span class="hl">ofertas increíbles</span>' +
          t.heroTitle.slice(idx + "ofertas increíbles".length);
      } else {
        title.textContent = t.heroTitle;
      }
    }
  }
  
  function TweaksApp() {
    const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
    React.useEffect(() => { applyTweaks(t); }, [t]);
    return (
      <TweaksPanel title="Tweaks">
        <TweakSection label="Marca" />
        <TweakColor
          label="Acento"
          value={t.accent}
          options={[
            ["#0062BE", "#43ABEE"],
            ["#0050A0", "#2E90DA"],
            ["#0B74E0", "#5CC0FF"],
            ["#1B2A6B", "#43ABEE"]
          ]}
          onChange={(v) => setTweak("accent", v)}
        />
        <TweakSection label="Forma" />
        <TweakSlider label="Redondez" value={t.radius} min={8} max={32} step={2} unit="px"
          onChange={(v) => setTweak("radius", v)} />
        <TweakRadio label="Sombras" value={t.shadows}
          options={["flat", "soft", "dramatic"]}
          onChange={(v) => setTweak("shadows", v)} />
        <TweakSection label="Copy" />
        <TweakText label="Título hero" value={t.heroTitle}
          onChange={(v) => setTweak("heroTitle", v)} />
      </TweaksPanel>
    );
  }
  
  (function mountTweaks() {
    const el = document.getElementById("tweaks-root");
    if (el && window.ReactDOM && window.useTweaks) {
      ReactDOM.createRoot(el).render(<TweaksApp />);
    }
  })();
  