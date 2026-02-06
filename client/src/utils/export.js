import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx-js-style';
import dayjs from 'dayjs';
import { formatCurrency, formatDate } from './format';

export const exportToPDF = (rows, summary) => {
  const doc = new jsPDF();
  const created = dayjs().format('MMM D, YYYY');
  doc.setFontSize(18);
  doc.text('MERN Finance Manager', 14, 18);
  doc.setFontSize(10);
  doc.text(`Generated: ${created}`, 14, 24);

  autoTable(doc, {
    startY: 30,
    head: [[
      'Date',
      'Type',
      'Category',
      'Amount',
      'Payment',
      'Notes'
    ]],
    body: rows.map((r) => [
      formatDate(r.date),
      r.type,
      r.category,
      formatCurrency(r.amount),
      r.paymentMode,
      r.notes || ''
    ]),
    styles: { fontSize: 9 },
    headStyles: { fillColor: [37, 99, 235] }
  });

  const finalY = doc.lastAutoTable.finalY + 8;
  doc.setFontSize(12);
  doc.text('Summary', 14, finalY);
  doc.setFontSize(10);
  doc.text(`Income: ${formatCurrency(summary.income)}`, 14, finalY + 6);
  doc.text(`Expense: ${formatCurrency(summary.expense)}`, 14, finalY + 12);
  doc.text(`Balance: ${formatCurrency(summary.balance)}`, 14, finalY + 18);

  doc.save(`finance-report-${dayjs().format('YYYYMMDD')}.pdf`);
};

const styleHeader = {
  font: { bold: true, color: { rgb: 'FFFFFF' } },
  fill: { fgColor: { rgb: '2563EB' } }
};

const styleIncome = {
  fill: { fgColor: { rgb: 'DCFCE7' } }
};

const styleExpense = {
  fill: { fgColor: { rgb: 'FEE2E2' } }
};

export const exportToExcel = (rows, summary) => {
  const mapRow = (r) => ({
    Date: formatDate(r.date),
    Type: r.type,
    Category: r.category,
    Amount: r.amount,
    Payment: r.paymentMode,
    Notes: r.notes || ''
  });

  const incomeRows = rows.filter((r) => ['income', 'salary', 'credit'].includes(r.type)).map(mapRow);
  const expenseRows = rows.filter((r) => ['expense', 'debit'].includes(r.type)).map(mapRow);

  const wb = XLSX.utils.book_new();
  const wsIncome = XLSX.utils.json_to_sheet(incomeRows);
  const wsExpense = XLSX.utils.json_to_sheet(expenseRows);
  const wsSummary = XLSX.utils.json_to_sheet([
    { Metric: 'Income', Value: summary.income },
    { Metric: 'Expense', Value: summary.expense },
    { Metric: 'Balance', Value: summary.balance }
  ]);

  const applyStyles = (ws, rowCount, style) => {
    const range = XLSX.utils.decode_range(ws['!ref'] || 'A1');
    for (let C = range.s.c; C <= range.e.c; C += 1) {
      const cellAddress = XLSX.utils.encode_cell({ r: 0, c: C });
      if (ws[cellAddress]) ws[cellAddress].s = styleHeader;
    }
    for (let R = 1; R <= rowCount; R += 1) {
      for (let C = range.s.c; C <= range.e.c; C += 1) {
        const cellAddress = XLSX.utils.encode_cell({ r: R, c: C });
        if (ws[cellAddress]) ws[cellAddress].s = style;
      }
    }
  };

  applyStyles(wsIncome, incomeRows.length, styleIncome);
  applyStyles(wsExpense, expenseRows.length, styleExpense);
  applyStyles(wsSummary, 3, { fill: { fgColor: { rgb: 'E2E8F0' } } });

  XLSX.utils.book_append_sheet(wb, wsIncome, 'Income');
  XLSX.utils.book_append_sheet(wb, wsExpense, 'Expenses');
  XLSX.utils.book_append_sheet(wb, wsSummary, 'Summary');

  XLSX.writeFile(wb, `finance-report-${dayjs().format('YYYYMMDD')}.xlsx`);
};
