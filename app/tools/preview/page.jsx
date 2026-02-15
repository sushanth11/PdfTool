
"use client";
export default function Preview() {
  return (
    <div>
      <h2>PDF Preview</h2>
      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => {
          const file = e.target.files[0];
          if (!file) return;
          const url = URL.createObjectURL(file);
          document.getElementById("frame").src = url;
        }}
      />
      <iframe id="frame" style={{ width: "100%", height: "80vh", marginTop: 16 }} />
    </div>
  );
}
