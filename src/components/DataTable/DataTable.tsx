import React from 'react';

export interface Column<T> {
  key: keyof T;
  title: string;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

function DataTable<T extends Record<string, any>>({
  data,
  columns,
  loading = false,
}: DataTableProps<T>) {
  if (loading) return <div>Loading...</div>;
  if (data.length === 0) return <div>No data available</div>;

  return (
    <table className="border-collapse border border-gray-300 w-full">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={String(col.key)} className="border p-2 text-left bg-gray-100">
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, index) => (
          <tr key={index}>
            {columns.map((col) => (
              <td key={String(col.key)} className="border p-2">
                {String(row[col.key])}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
