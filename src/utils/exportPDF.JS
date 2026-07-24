import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function exportPDF(data, headers, fields, fileName) {
    const doc = new jsPDF();

    // Title
    doc.setFontSize(16);
    doc.text("Results Report", 14, 18);

    // Build rows
    const rows = data.map(item =>
        fields.map(field => item[field])
    );

    autoTable(doc, {
        head: [headers],
        body: rows,
        startY: 25,
        theme: "grid",
        headStyles: {
            fillColor: [249, 115, 22] // Tailwind orange-500
        }
    });

    doc.save(fileName);
}