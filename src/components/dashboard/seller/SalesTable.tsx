import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { money } from "@/lib/cart";
import { formatDate } from "@/lib/format";
import type { SaleRow } from "@/types";

export default function SalesTable({ rows }: { rows: SaleRow[] }) {
  return (
    <Table>
      <TableHeader>
        <TableRow className="border-line hover:bg-transparent">
          <TableHead className="text-soft">Order ID</TableHead>
          <TableHead className="text-soft">Product</TableHead>
          <TableHead className="text-soft">Purchase date</TableHead>
          <TableHead className="text-soft">Qty</TableHead>
          <TableHead className="text-soft">Gross sale</TableHead>
          <TableHead className="text-soft">Commission (10%)</TableHead>
          <TableHead className="text-soft">Net earnings (90%)</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((r) => (
          <TableRow key={r._id} className="border-line">
            <TableCell className="font-medium text-white">{r.orderId}</TableCell>
            <TableCell className="max-w-[220px] truncate text-soft">{r.productName}</TableCell>
            <TableCell className="whitespace-nowrap text-soft">{formatDate(r.purchasedAt)}</TableCell>
            <TableCell className="text-soft">{r.quantity}</TableCell>
            <TableCell className="font-semibold text-white">{money(r.grossSale)}</TableCell>
            <TableCell className="text-red-300">-{money(r.commission)}</TableCell>
            <TableCell className="font-semibold text-lime-400">{money(r.netEarnings)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}