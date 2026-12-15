/**
 * Klikací mapa krajů pro onboarding (Michal 11. 12. 2026: „území = klikací mapa krajů“).
 *
 * Obrysy dává web (`/api/v2/onboarding/mapa`, data `NUTS_MAPA` z rwx-ui – stejné jako
 * komponenta NutsMapa na webu). Kreslí se jako SVG ve WebView: react-native-webview je
 * v binárce aplikace, takže mapa jde vydat aktualizací OTA bez nového buildu do obchodů
 * (react-native-svg v aplikaci není). Výběr drží React Native; do WebView se jen
 * posílá stav (`injectJavaScript`), stránka se nepřekresluje.
 */
import { useEffect, useMemo, useRef, useState } from "react";
import { View } from "react-native";
import { WebView, type WebViewMessageEvent } from "react-native-webview";
import type { OnboardingMapa } from "@/lib/endpoints";

const VYBER = "#2563EB";
const CELA_ZEME = "rgba(37,99,235,0.25)";
const NEVYBRANO = "#E7E5E4";

export default function MapaKraju({
  mapa,
  vybrane,
  onZmena,
  aktivita,
  sidlo,
  onNad,
}: {
  mapa: OnboardingMapa;
  /** Vybrané kódy krajů; prázdné = celá země. */
  vybrane: string[];
  onZmena: (kody: string[]) => void;
  aktivita?: Record<string, number>;
  sidlo?: string | null;
  /** Naposledy ťuknutý kraj (pro popisek pod mapou). */
  onNad?: (kod: string) => void;
}) {
  const ref = useRef<WebView>(null);
  const [nacteno, setNacteno] = useState(false);
  const rozmer = mapa.mapa ?? { sirka: 1000, vyska: 600 };

  const html = useMemo(() => {
    const maxA = Math.max(0, ...Object.values(aktivita ?? {}));
    const cesty = mapa.regiony
      .filter((r) => r.d)
      .map((r) => {
        const a = aktivita?.[r.kod] ?? 0;
        const podil = maxA && a ? (0.15 + 0.35 * (a / maxA)).toFixed(2) : "0";
        return `<path data-kod="${r.kod}" data-a="${podil}" d="${r.d}" fill-rule="evenodd"/>`;
      })
      .join("");
    const s = sidlo ? mapa.regiony.find((r) => r.kod === sidlo && r.x !== null) : null;
    const tecka = s ? `<circle cx="${s.x}" cy="${s.y}" r="9" fill="#fff" stroke="#1C1917" stroke-width="3" pointer-events="none"/>` : "";
    return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<style>html,body{margin:0;padding:0;background:transparent;-webkit-tap-highlight-color:transparent}svg{width:100%;height:auto;display:block}
path{stroke:#fff;stroke-width:2;transition:fill .15s}</style></head><body>
<svg viewBox="-6 -6 ${rozmer.sirka + 12} ${rozmer.vyska + 12}">${cesty}${tecka}</svg>
<script>
var vyb=[];
function barvy(){var cela=vyb.length===0;document.querySelectorAll('path').forEach(function(p){var k=p.getAttribute('data-kod');var a=parseFloat(p.getAttribute('data-a'));
p.style.fill=vyb.indexOf(k)>=0?'${VYBER}':cela?'${CELA_ZEME}':(a>0?'color-mix(in srgb, ${VYBER} '+Math.round(a*100)+'%, ${NEVYBRANO})':'${NEVYBRANO}');});}
window.nastav=function(v){vyb=v;barvy();};
document.querySelectorAll('path').forEach(function(p){p.addEventListener('click',function(){window.ReactNativeWebView.postMessage(p.getAttribute('data-kod'));});});
barvy();
</script></body></html>`;
  }, [mapa, aktivita, sidlo, rozmer.sirka, rozmer.vyska]);

  useEffect(() => {
    if (nacteno) ref.current?.injectJavaScript(`window.nastav(${JSON.stringify(vybrane)});true;`);
  }, [vybrane, nacteno]);

  function zprava(e: WebViewMessageEvent) {
    const kod = e.nativeEvent.data;
    if (!mapa.regiony.some((r) => r.kod === kod)) return;
    onNad?.(kod);
    const dalsi = vybrane.includes(kod) ? vybrane.filter((k) => k !== kod) : [...vybrane, kod];
    // Vybrané všechny kraje = celá země.
    onZmena(dalsi.length === mapa.regiony.length ? [] : dalsi);
  }

  return (
    <View style={{ width: "100%", aspectRatio: (rozmer.sirka + 12) / (rozmer.vyska + 12) }}>
      <WebView
        ref={ref}
        originWhitelist={["*"]}
        source={{ html }}
        onMessage={zprava}
        onLoadEnd={() => setNacteno(true)}
        scrollEnabled={false}
        bounces={false}
        style={{ backgroundColor: "transparent" }}
        javaScriptEnabled
      />
    </View>
  );
}
