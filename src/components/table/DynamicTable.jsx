// import React from 'react';
// import { MoreHorizontal, ExternalLink, Pencil, Settings, FileText } from 'lucide-react';
// import {
//     DropdownMenu,
//     DropdownMenuContent,
//     DropdownMenuItem,
//     DropdownMenuTrigger
// } from "@/components/ui/dropdown-menu";
// import { Button } from "@/components/ui/button";
// import { useNavigate } from 'react-router-dom';
// // import { LiaToggleOnSolid } from "react-icons/lia";
// // import { RiDeleteBin6Line } from 'react-icons/ri';

// const DynamicTable = ({
//     columns,
//     data,
//     columnVisibility,
//     onStatusToggle,
//     onRowClick,
//     actionButtons = true,
//     rowClassName,
//     onEdit,
//     onDelete,
//     onOpen,
//     showOpen = true,
//     showCheckbox = true,
//     onManage,
//     onApplicantForm,
//     showManage = true,
//     showApplicantForm = true,
//     navigationConfig = {
//         open: { path: '/', stateKey: 'data' },
//         edit: { path: '/', stateKey: 'data' },
//         manage: { path: '/', stateKey: 'data' },
//         applicantForm: { path: '/', stateKey: 'data' },
//     },
// }) => {
//     const navigate = useNavigate();

//     const handleOpen = (row) => {
//         const clone = { ...row };
//         delete clone.onStatusToggle;
//         try {
//             const key = `persist_${navigationConfig.open.stateKey || 'data'}`;
//             localStorage.setItem(key, JSON.stringify(clone));
//         } catch (_e) { }

//         navigate(`${navigationConfig.open.path}/${row.module_id || row.id}`, {
//             state: { [navigationConfig.open.stateKey]: clone }
//         });
//     };

//     const handleEdit = (row) => {
//         if (onEdit) {
//             onEdit(row);
//         } else if (navigationConfig.edit?.path) {
//             navigate(navigationConfig.edit.path, { state: { [navigationConfig.edit.stateKey]: row } });
//         }
//     };

//     const handleDelete = (row) => {
//         if (onDelete) {
//             onDelete(row);
//         } else {
//             console.warn("onDelete not provided, please pass onDelete prop");
//         }
//     };
//     const handleManage = (row) => {
//         if (onManage) {
//             onManage(row);
//         } else if (navigationConfig.manage?.path) {
//             const clone = { ...row };
//             delete clone.onStatusToggle;
//             try {
//                 const key = `persist_${navigationConfig.manage.stateKey || 'data'}`;
//                 localStorage.setItem(key, JSON.stringify(clone));
//             } catch (_e) { }

//             navigate(`${navigationConfig.manage.path}/${row.module_id || row.id}`, {
//                 state: { [navigationConfig.manage.stateKey]: clone }
//             });
//         }
//     };

//     const handleApplicantForm = (row) => {
//         if (onApplicantForm) {
//             onApplicantForm(row);
//         } else if (navigationConfig.applicantForm?.path) {
//             const clone = { ...row };
//             delete clone.onStatusToggle;
//             try {
//                 const key = `persist_${navigationConfig.applicantForm.stateKey || 'data'}`;
//                 localStorage.setItem(key, JSON.stringify(clone));
//             } catch (_e) { }

//             navigate(`${navigationConfig.applicantForm.path}/${row.module_id || row.id}`, {
//                 state: { [navigationConfig.applicantForm.stateKey]: clone }
//             });
//         }
//     };
//     return (
//         <div className="w-full">
//             <div className="overflow-x-auto">
//                 {data.length > 0 ? (
//                     <table className="w-full">
//                         <thead>
//                             <tr className="border-b border-gray-200 dark:border-gray-700">
//                                 {showCheckbox && (
//                                     <th scope="col" className="w-[40px] px-2 sm:px-3 py-3">
//                                         <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
//                                     </th>
//                                 )}
//                                 {columns.map((column) =>
//                                     columnVisibility[column.id] ? (
//                                         <th
//                                             key={column.id}
//                                             scope="col"
//                                             className="px-3 sm:px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider"
//                                             style={column.width ? { width: column.width } : {}}
//                                         >
//                                             {column.label}
//                                         </th>
//                                     ) : null
//                                 )}
//                             </tr>
//                         </thead>
//                         <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
//                             {data.map((row, rowIndex) => (
//                                 <tr
//                                     key={rowIndex}
//                                     className={`transition-colors 
//                                                             ${rowClassName ? rowClassName(row) : ""} 
//                                                             hover:bg-gray-50 dark:hover:bg-gray-800/50
//                                                         `}
//                                                                                             onClick={() => onRowClick && onRowClick(row)}
//                                 >

//                                     {showCheckbox && (
//                                         <td className="w-[40px] px-2 sm:px-3 py-4">
//                                             <input type="checkbox" className="rounded border-gray-300 dark:border-gray-600" />
//                                         </td>
//                                     )}

//                                     {columns.map((column) =>
//                                         columnVisibility[column.id] ? (
//                                             <td key={column.id} className="px-3 sm:px-4 py-3">
//                                                 {column.id === 'actions' ? (
//                                                     <DropdownMenu>
//                                                         <DropdownMenuTrigger asChild>
//                                                             <Button variant="outline" className="h-8 w-8 p-0">
//                                                                 <span className="sr-only">Open menu</span>
//                                                                 <MoreHorizontal className="h-4 w-4" />
//                                                             </Button>
//                                                         </DropdownMenuTrigger>
//                                                         <DropdownMenuContent
//                                                             align="end"
//                                                             className="border-none p-0"
//                                                             style={{ background: 'var(--theme-bg)' }}
//                                                         >
//                                                             {showOpen && (
//                                                                 <DropdownMenuItem
//                                                                     className="focus:bg-gray-100 dark:focus:bg-gray-800 cursor-pointer px-3 py-2"
//                                                                     onClick={() => (onOpen ? onOpen(row) : handleOpen(row))}
//                                                                 >
//                                                                     <ExternalLink className="mr-2 h-4 w-4" />
//                                                                     <span>Open</span>
//                                                                 </DropdownMenuItem>
//                                                             )}

//                                                             {showManage && (
//                                                                 <DropdownMenuItem
//                                                                     className="focus:bg-gray-100 dark:focus:bg-gray-800 cursor-pointer px-3 py-2"
//                                                                     onClick={() => handleManage(row)}
//                                                                 >
//                                                                     <Settings className="mr-2 h-4 w-4" />
//                                                                     <span>Manage Form</span>
//                                                                 </DropdownMenuItem>
//                                                             )}
//                                                             {showApplicantForm && (
//                                                                 <DropdownMenuItem
//                                                                     className="focus:bg-gray-100 dark:focus:bg-gray-800 cursor-pointer px-3 py-2"
//                                                                     onClick={() => handleApplicantForm(row)}
//                                                                 >
//                                                                     <FileText className="mr-2 h-4 w-4" />
//                                                                     <span>Applicant Form</span>
//                                                                 </DropdownMenuItem>
//                                                             )}

//                                                             <DropdownMenuItem
//                                                                 className="focus:bg-gray-100 dark:focus:bg-gray-800 cursor-pointer px-3 py-2"
//                                                                 onClick={() => handleEdit(row)}
//                                                             >
//                                                                 <Pencil className="mr-2 h-4 w-4" />
//                                                                 <span>Edit</span>
//                                                             </DropdownMenuItem>

//                                                             <DropdownMenuItem
//                                                                 className="focus:bg-gray-100 dark:focus:bg-gray-800 cursor-pointer px-3 py-2"
//                                                                 onClick={() => handleDelete(row)}
//                                                             >
//                                                                 {/* <RiDeleteBin6Line className="mr-2 h-4 w-4" /> */}
//                                                                 <span>Delete</span>
//                                                             </DropdownMenuItem>
//                                                         </DropdownMenuContent>
//                                                     </DropdownMenu>
//                                                 ) : column.id === 'status' ? (
//                                                     <div
//                                                         className="flex items-center cursor-pointer"
//                                                         onClick={(e) => {
//                                                             e.stopPropagation();
//                                                             let currentStatus = typeof row.status === 'boolean'
//                                                                 ? row.status
//                                                                 : row.status === 'Active' || row.status === 'active';
//                                                             const newStatus = !currentStatus;
//                                                             onStatusToggle && onStatusToggle(row, newStatus ? 'Active' : 'Inactive');
//                                                         }}
//                                                     >
//                                                         <LiaToggleOnSolid
//                                                             className={`text-3xl transition-transform ${(typeof row.status === 'boolean' ? row.status : row.status === 'Active' || row.status === 'active')
//                                                                 ? "text-black"
//                                                                 : "text-gray-400 rotate-180"
//                                                                 }`}
//                                                         />
//                                                         {/* <span className="ml-2 text-sm font-medium text-gray-900 dark:text-gray-100">
//                               {(typeof row.status === 'boolean' ? row.status : row.status === 'Active' || row.status === 'active').toString()}
//                             </span> */}
//                                                     </div>
//                                                 ) : column.Cell ? (
//                                                     // Render custom cell (like image)
//                                                     column.Cell({ row })
//                                                 ) : (
//                                                     <span className="text-sm text-gray-900 dark:text-gray-100">
//                                                         {row[column.id]}
//                                                     </span>
//                                                 )}
//                                             </td>
//                                         ) : null
//                                     )}
//                                 </tr>
//                             ))}
//                         </tbody>
//                     </table>
//                 ) : (
//                     <p className="text-center text-gray-500 dark:text-gray-400 py-6">No data found</p>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default DynamicTable;



import React from 'react';
import { MoreHorizontal, ExternalLink, Pencil, Settings, FileText } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';

const DynamicTable = ({
  columns = [],
  data = [],
  columnVisibility = {},
  onStatusToggle,
  onRowClick,
  actionButtons = true,
  rowClassName,
  onEdit,
  onDelete,
  onOpen,
  showOpen = true,
  showCheckbox = true,
  onManage,
  onApplicantForm,
  showManage = true,
  showApplicantForm = true,
  navigationConfig = {
    open: { path: '/', stateKey: 'data' },
    edit: { path: '/', stateKey: 'data' },
    manage: { path: '/', stateKey: 'data' },
    applicantForm: { path: '/', stateKey: 'data' },
  },
}) => {
  const navigate = useNavigate();

  const safeData = Array.isArray(data) ? data : [];

  const handleOpen = (row) => {
    if (onOpen) return onOpen(row);

    navigate(
      `${navigationConfig.open.path}/${row.id}`,
      { state: { [navigationConfig.open.stateKey]: row } }
    );
  };

  return (
    <div className="w-full overflow-x-auto">
      {safeData.length > 0 ? (
        <table className="w-full">
          <thead>
            <tr className="border-b">
              {showCheckbox && <th className="w-10" />}
              {columns.map(col =>
                columnVisibility[col.id] && (
                  <th key={col.id} className="px-4 py-3 text-left text-xs font-semibold uppercase">
                    {col.label}
                  </th>
                )
              )}
            </tr>
          </thead>

          <tbody className="divide-y">
            {safeData.map((row, idx) => (
              <tr
                key={idx}
                className="hover:bg-gray-50 cursor-pointer"
                onClick={() => onRowClick?.(row)}
              >
                {showCheckbox && (
                  <td className="px-3">
                    <input type="checkbox" />
                  </td>
                )}

                {columns.map(col =>
                  columnVisibility[col.id] && (
                    <td key={col.id} className="px-4 py-3">
                      {col.id === "actions" ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            {showOpen && (
                              <DropdownMenuItem onClick={() => handleOpen(row)}>
                                <ExternalLink className="h-4 w-4 mr-2" /> Open
                              </DropdownMenuItem>
                            )}
                            <DropdownMenuItem onClick={() => onEdit?.(row)}>
                              <Pencil className="h-4 w-4 mr-2" /> Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onDelete?.(row)}>
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        <span>{row[col.id] ?? "-"}</span>
                      )}
                    </td>
                  )
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="text-center py-6 text-gray-500">No data found</p>
      )}
    </div>
  );
};

export default DynamicTable;
