export default function exportCSV(
    data,
    headers,
    fields,
    filename = "records.csv"
) {
    // Check if there is data to export
    if (!data || data.length === 0) {
        alert("No records available to export.");
        return;
    }

    // Ensure headers and fields match
    if (headers.length !== fields.length) {
        throw new Error(
            "Headers and fields arrays must have the same length."
        );
    }

    // Create the header row
    const headerRow = headers.join(",");

    // Create each data row
    const rows = data.map((record) =>
        fields
            .map((field) => {
                let value = record[field];

                // Handle null or undefined values
                if (value === null || value === undefined) {
                    value = "";
                }

                // Convert to string and escape quotes
                value = String(value).replace(/"/g, '""');

                // Wrap in quotes to preserve commas and special characters
                return `"${value}"`;
            })
            .join(",")
    );

    // Combine everything into one CSV string
    const csv = [headerRow, ...rows].join("\n");

    // Create a Blob from the CSV
    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;",
    });

    // Create a temporary URL
    const url = URL.createObjectURL(blob);

    // Create a temporary download link
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;

    // Trigger the download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Free memory
    URL.revokeObjectURL(url);
}