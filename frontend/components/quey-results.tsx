import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function QueryResults({ data }: { data: any }) {
  if (!data || data.resultType !== "vector") return null;

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Instance</TableHead>
          <TableHead>Value</TableHead>
          <TableHead>Timestamp</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.result.map((entry: any, index: number) => (
          <TableRow key={index}>
            <TableCell>{entry.metric?.instance}</TableCell>
            <TableCell>{entry.value[1]}</TableCell>
            <TableCell>
              {new Date(entry.value[0] * 1000).toLocaleString()}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
