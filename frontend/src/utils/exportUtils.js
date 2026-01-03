import jsPDF from "jspdf";
import "jspdf-autotable";

export const exportToCSV = (data, filename = "expenses.csv") => {
  if (!data || data.length === 0) {
    alert("No data to export");
    return;
  }

  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map((row) =>
      headers
        .map((header) => {
          const cell = row[header];
          return typeof cell === "string" && cell.includes(",")
            ? `"${cell}"`
            : cell;
        })
        .join(",")
    ),
  ].join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", filename);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

// export const exportToPDF = async (data, filename = "expenses.pdf") => {
//   alert("PDF export would require jsPDF library installation");

//   const doc = new jsPDF();
//   doc.text("Expense Report", 20, 20);

//   const tableData = data.map((expense) => [
//     expense.date,
//     expense.title,
//     expense.category,
//     `$${expense.amount}`,
//     expense.description || "",
//   ]);

//   doc.autoTable({
//     head: [["Date", "Title", "Category", "Amount", "Description"]],
//     body: tableData,
//     startY: 30,
//   });

//   doc.save(filename);
// };
