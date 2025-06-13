import React, { useState } from 'react';
import { PenLine, Check, X, Plus, Trash2 } from 'lucide-react';

interface Column<T> {
  header: string;
  accessor: keyof T;
  type?: 'text' | 'number' | 'select';
  options?: string[];
  render?: (value: any) => React.ReactNode;
  editable?: boolean;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  onRowClick?: (item: T) => void;
  onRowUpdate?: (oldItem: T, newItem: T) => void;
  onRowDelete?: (item: T, index: number) => void;
  onAddRow?: () => void;
  showAddButton?: boolean;
  canDeleteRow?: (index: number) => boolean;
}

export function Table<T>({ 
  columns, 
  data, 
  onRowClick, 
  onRowUpdate, 
  onRowDelete, 
  onAddRow, 
  showAddButton = true,
  canDeleteRow
}: TableProps<T>) {
  const [editingCell, setEditingCell] = useState<{ rowIndex: number; column: keyof T } | null>(null);
  const [editValue, setEditValue] = useState<string>('');

  const handleEditClick = (rowIndex: number, column: keyof T, value: any) => {
    setEditingCell({ rowIndex, column });
    setEditValue(String(value));
  };

  const handleSave = (rowIndex: number, column: keyof T) => {
    if (!onRowUpdate) return;

    const oldItem = data[rowIndex];
    let newValue: any = editValue;
    
    // Type conversion based on column type
    const columnDef = columns.find(col => col.accessor === column);
    if (columnDef?.type === 'number') {
      newValue = parseFloat(editValue) || 0;
    } else if (column === 'frequency') {
      // Validate frequency format (e.g., "12 months" or "yearly")
      if (!editValue.match(/^\d+\s+months$|^yearly$/)) {
        alert('Please enter frequency as "X months" or "yearly"');
        return;
      }
    }

    const newItem = {
      ...oldItem,
      [column]: newValue,
    };

    onRowUpdate(oldItem, newItem);
    setEditingCell(null);
  };

  const handleCancel = () => {
    setEditingCell(null);
  };

  const handleDelete = (item: T, index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRowDelete) {
      onRowDelete(item, index);
    }
  };

  const renderCell = (item: T, column: Column<T>, rowIndex: number) => {
    const value = item[column.accessor];
    const isEditing = editingCell?.rowIndex === rowIndex && editingCell?.column === column.accessor;

    if (isEditing) {
      return (
        <div className="flex items-center">
          <input
            type={column.type === 'number' ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            className="w-full px-2 py-1 border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
            autoFocus
            placeholder={column.accessor === 'frequency' ? 'e.g., "12 months" or "yearly"' : ''}
          />
          <button
            onClick={() => handleSave(rowIndex, column.accessor)}
            className="ml-2 text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
          >
            <Check className="w-4 h-4" />
          </button>
          <button
            onClick={handleCancel}
            className="ml-2 text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between">
        <span className="text-gray-900 dark:text-white">
          {column.render ? column.render(value) : String(value)}
        </span>
        <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
          {column.editable && (
            <button
              onClick={() => handleEditClick(rowIndex, column.accessor, value)}
              className="ml-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
            >
              <PenLine className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  };

  const shouldShowDeleteButton = (index: number) => {
    if (!onRowDelete) return false;
    if (canDeleteRow) return canDeleteRow(index);
    return true;
  };

  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={index}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider"
                >
                  {column.header}
                </th>
              ))}
              {onRowDelete && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((item, rowIndex) => (
              <tr
                key={rowIndex}
                onClick={() => !editingCell && onRowClick?.(item)}
                className={`group ${onRowClick && !editingCell ? 'cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700' : ''} transition-colors duration-200`}
              >
                {columns.map((column, colIndex) => (
                  <td
                    key={colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400"
                  >
                    {renderCell(item, column, rowIndex)}
                  </td>
                ))}
                {onRowDelete && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                    {shouldShowDeleteButton(rowIndex) ? (
                      <button
                        onClick={(e) => handleDelete(item, rowIndex, e)}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 opacity-0 group-hover:opacity-100 transition-opacity"
                        title="Delete row"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : (
                      <span className="text-gray-400 dark:text-gray-600" title="Cannot delete default rows">
                        <Trash2 className="w-4 h-4 opacity-30" />
                      </span>
                    )}
                  </td>
                )}
              </tr>
            ))}
            {data.length === 0 && (
              <tr>
                <td colSpan={columns.length + (onRowDelete ? 1 : 0)} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                  No data available. Click "Add Row" to get started.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {showAddButton && onAddRow && (
        <button
          onClick={onAddRow}
          className="flex items-center px-4 py-2 text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-md transition-colors duration-200"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Row
        </button>
      )}
    </div>
  );
}