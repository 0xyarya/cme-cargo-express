import { useEffect } from "react";

export default function SEO() {
  useEffect(() => {
    // ===== META BASIC =====
    document.title =
      "Cargo Bandara | Pengiriman Cargo Via Udara Termurah - CME Cargo Express";

    setMeta(
      "description",
      "Cargo bandara dengan layanan pengiriman cargo via udara cepat, aman, dan harga termurah ke seluruh Indonesia. CME Cargo Express siap melayani hari ini."
    );

    setMeta(
      "keywords",
      "cargo udara, jasa cargo udara, pengiriman udara, ekspedisi udara, cargo cepat, pengiriman barang udara"
    );

    // ===== OPEN GRAPH =====
    setProperty(
      "og:title",
      "Jasa Cargo Udara Cepat & Aman | CME Cargo Express"
    );
    setProperty(
      "og:description",
      "Solusi pengiriman cargo udara cepat dan aman ke seluruh Indonesia. Pickup & drop barang tersedia."
    );
    setProperty("og:type", "website");
    setProperty("og:url", window.location.href);
    setProperty(
      "og:image",
      `${window.location.origin}/images/logo.png`
    );

    // ===== SCHEMA =====
    injectSchema();
  }, []);

  return null;
}

// ================= HELPERS =================
function setMeta(name, content) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", name);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function setProperty(property, content) {
  let meta = document.querySelector(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("property", property);
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", content);
}

function injectSchema() {
    const schema = {
        "@context": "https://schema.org",
        "@graph": [
        {
            "@type": "Organization",
            "@id": "https://cmecargoexpress.com/#organization",
            "name": "CME Cargo Express",
            "url": "https://cmecargoexpress.com",
            "logo": "https://cmecargoexpress.com/images/logo.png",
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+62-8xxxxxxxxxx",
              "contactType": "customer service",
              "areaServed": "ID",
              "availableLanguage": ["id"]
            }
        },
        {
            "@type": "WebPage",
            "@id": "https://cmecargoexpress.com/",
            "url": "https://cmecargoexpress.com",
            "name": "Jasa Cargo Udara Cepat & Aman",
            "description":
            "Layanan cargo udara cepat dan aman ke seluruh Indonesia. Pickup dan drop barang tersedia."
        },
        {
            "@type": "Service",
            "@id": "https://cmecargoexpress.com/#service",
            "serviceType": "Jasa Cargo Udara",
            "provider": {
              "@id": "https://cmecargoexpress.com/#organization"
            },
            "areaServed": {
              "@type": "Country",
              "name": "Indonesia"
            },
            "description":
            "Pengiriman cargo udara cepat untuk dokumen, elektronik, industri, medis, dan produk pertanian."
        }
        ]
    };

    let script = document.getElementById("schema-seo");
    if (!script) {
        script = document.createElement("script");
        script.type = "application/ld+json";
        script.id = "schema-seo";
        document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(schema);
}
