"use client";

import { FormEvent, useState } from "react";

type ReportType = "report" | "letter";
type Tab = "free" | "uploadData" | "uploadDocs";

export default function Home() {
  const [type, setType] = useState<ReportType>("report");
  const [language, setLanguage] = useState("es");
  const [context, setContext] = useState("");
  const [instructions, setInstructions] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("free");
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [docFiles, setDocFiles] = useState<File[]>([]);
  const [docStatus, setDocStatus] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch(
        process.env.NEXT_PUBLIC_BACKEND_URL ??
          "http://localhost:4000/api/reports/generate-free",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            type,
            language,
            context,
            instructions: instructions || undefined,
          }),
        }
      );

      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(json.error?.message ?? "Error al generar el informe");
      }

      setResult(json.data.content);
    } catch (err: any) {
      setError(err.message ?? "Error inesperado");
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    setUploadStatus(null);
    setError(null);

    if (!file) {
      setError("Selecciona un archivo CSV antes de subirlo.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch(
        "http://localhost:4000/api/students/import",
        {
          method: "POST",
          body: formData,
        }
      );

      const json = await res.json();
      if (!res.ok || json.error) {
        throw new Error(
          json.error?.message ??
            "Error al subir y procesar el archivo de datos."
        );
      }

      setUploadStatus(
        `Importación completada. Registros procesados: ${json.data.importedCount}`
      );
    } catch (err: any) {
      setError(err.message ?? "Error inesperado al subir el archivo.");
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "2rem",
        background: "#f5f7fb",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <section style={{ maxWidth: 900, width: "100%" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
          Generador de informes y cartas académicas
        </h1>
        <p style={{ marginBottom: "1rem", color: "#444" }}>
          Elige entre generación libre o cargar datos para que la app pueda
          construir informes con tu base de datos.
        </p>

        <div
          style={{
            display: "inline-flex",
            borderRadius: 999,
            background: "#e5e7eb",
            padding: 4,
            marginBottom: "1rem",
          }}
        >
          <button
            type="button"
            onClick={() => setActiveTab("free")}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 999,
              border: "none",
              background: activeTab === "free" ? "#ffffff" : "transparent",
              color: activeTab === "free" ? "#111827" : "#4b5563",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Generación libre
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("uploadData")}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 999,
              border: "none",
              background: activeTab === "uploadData" ? "#ffffff" : "transparent",
              color: activeTab === "uploadData" ? "#111827" : "#4b5563",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Subir datos (CSV)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("uploadDocs")}
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 999,
              border: "none",
              background: activeTab === "uploadDocs" ? "#ffffff" : "transparent",
              color: activeTab === "uploadDocs" ? "#111827" : "#4b5563",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Subir documentos (PDF/Word)
          </button>
        </div>

        {activeTab === "free" && (
          <form
            onSubmit={handleSubmit}
            style={{
              display: "grid",
              gap: "1rem",
              padding: "1.25rem",
              borderRadius: "0.75rem",
              background: "#ffffff",
              boxShadow:
                "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.1)",
            }}
          >
          <div style={{ display: "flex", gap: "1rem" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
              >
                Tipo
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as ReportType)}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 8,
                  border: "1px solid #d0d7e2",
                }}
              >
                <option value="report">Informe</option>
                <option value="letter">Carta</option>
              </select>
            </div>
            <div style={{ flex: 1 }}>
              <label
                style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
              >
                Idioma
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                style={{
                  width: "100%",
                  padding: "0.5rem",
                  borderRadius: 8,
                  border: "1px solid #d0d7e2",
                }}
              >
                <option value="es">Español</option>
                <option value="en">Inglés</option>
              </select>
            </div>
          </div>

          <div>
            <label
              style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
            >
              Contexto académico
            </label>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              required
              rows={6}
              placeholder="Describe al estudiante/grupo, curso, fortalezas, dificultades, etc."
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 8,
                border: "1px solid #d0d7e2",
                resize: "vertical",
              }}
            />
          </div>

          <div>
            <label
              style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
            >
              Instrucciones (opcional)
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              rows={4}
              placeholder="Tono (formal/cercano), extensión, estructura (introducción, desarrollo, cierre)..."
              style={{
                width: "100%",
                padding: "0.5rem",
                borderRadius: 8,
                border: "1px solid #d0d7e2",
                resize: "vertical",
              }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "0.75rem 1.5rem",
              borderRadius: 999,
              border: "none",
              background: "#1d4ed8",
              color: "#ffffff",
              fontWeight: 600,
              cursor: loading ? "default" : "pointer",
              opacity: loading ? 0.7 : 1,
              alignSelf: "flex-start",
            }}
          >
            {loading ? "Generando..." : "Generar texto"}
          </button>

            {error && (
              <p style={{ color: "#b91c1c", fontSize: "0.9rem" }}>{error}</p>
            )}
          </form>
        )}

        {activeTab === "uploadData" && (
          <form
            onSubmit={handleUpload}
            style={{
              display: "grid",
              gap: "1rem",
              padding: "1.25rem",
              borderRadius: "0.75rem",
              background: "#ffffff",
              boxShadow:
                "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.1)",
            }}
          >
            <div>
              <label
                style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
              >
                Archivo CSV con datos académicos
              </label>
              <input
                type="file"
                accept=".csv"
                onChange={(e) => {
                  setFile(e.target.files?.[0] ?? null);
                  setUploadStatus(null);
                }}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                Más adelante este archivo se usará para poblar la base de datos
                (alumnos, calificaciones, etc.) y generar informes basados en
                esos datos.
              </p>
            </div>

            <button
              type="submit"
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: 999,
                border: "none",
                background: "#059669",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
                alignSelf: "flex-start",
              }}
            >
              Subir y procesar
            </button>

            {uploadStatus && (
              <p style={{ color: "#065f46", fontSize: "0.9rem" }}>
                {uploadStatus}
              </p>
            )}

            {error && (
              <p style={{ color: "#b91c1c", fontSize: "0.9rem" }}>{error}</p>
            )}
          </form>
        )}

        {activeTab === "uploadDocs" && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              setDocStatus(null);
              setError(null);

              if (!docFiles.length) {
                setError("Selecciona uno o varios PDF/Word antes de subir.");
                return;
              }

              const formData = new FormData();
              docFiles.forEach((f) => formData.append("files", f));

              try {
                const res = await fetch(
                  "http://localhost:4000/api/documents/upload",
                  {
                    method: "POST",
                    body: formData,
                  }
                );
                const json = await res.json();
                if (!res.ok || json.error) {
                  throw new Error(
                    json.error?.message ??
                      "Error al subir y registrar el documento."
                  );
                }
                setDocStatus(
                  `Documentos registrados: ${json.data.count}. Más adelante se usará su contenido para generar informes.`
                );
              } catch (err: any) {
                setError(
                  err.message ??
                    "Error inesperado al subir el documento de referencia."
                );
              }
            }}
            style={{
              display: "grid",
              gap: "1rem",
              padding: "1.25rem",
              borderRadius: "0.75rem",
              background: "#ffffff",
              boxShadow:
                "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.1)",
            }}
          >
            <div>
              <label
                style={{ display: "block", fontWeight: 600, marginBottom: 4 }}
              >
                Documento académico (PDF o Word)
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx"
                multiple
                onChange={(e) => {
                  const files = e.target.files
                    ? Array.from(e.target.files)
                    : [];
                  setDocFiles(files);
                  setDocStatus(null);
                }}
              />
              <p style={{ fontSize: "0.85rem", color: "#6b7280" }}>
                Puedes subir varios documentos a la vez. Servirán como base de
                conocimiento (reglamentos, programaciones, plantillas largas)
                para que la app redacte informes en coherencia con su
                contenido.
              </p>
            </div>

            <button
              type="submit"
              style={{
                padding: "0.75rem 1.5rem",
                borderRadius: 999,
                border: "none",
                background: "#7c3aed",
                color: "#ffffff",
                fontWeight: 600,
                cursor: "pointer",
                alignSelf: "flex-start",
              }}
            >
              Subir documento
            </button>

            {docStatus && (
              <p style={{ color: "#4c1d95", fontSize: "0.9rem" }}>
                {docStatus}
              </p>
            )}

            {error && (
              <p style={{ color: "#b91c1c", fontSize: "0.9rem" }}>{error}</p>
            )}
          </form>
        )}

        {result && activeTab === "free" && (
          <section
            style={{
              marginTop: "1.25rem",
              padding: "1.25rem",
              borderRadius: "0.75rem",
              background: "#ffffff",
              boxShadow:
                "0 10px 15px -3px rgba(0,0,0,0.08), 0 4px 6px -4px rgba(0,0,0,0.1)",
            }}
          >
            <h2 style={{ fontSize: "1.25rem", marginBottom: "0.75rem" }}>
              Resultado
            </h2>
            <pre
              style={{
                whiteSpace: "pre-wrap",
                fontFamily: "inherit",
                fontSize: "0.95rem",
              }}
            >
              {result}
            </pre>
          </section>
        )}
      </section>
    </main>
  );
}
