import React, { useEffect, useRef, useState } from 'react';
import { Globe, MapPin, Activity, ArrowLeft } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '@/components/DashboardLayout';
import DataCards from '@/components/DataCards';
import { Card, CardContent } from '@/components/ui/card';
import {
  editStudent,
  fetchStudentById,
  fetchStudents,
  fetchStudentsByFilter,
  removeStudent,
  setCurrentPage,
  setItemsPerPage
} from '@/redux/slices/student/StudentSlice';
import DynamicTable from '@/components/table/DynamicTable';

const Students = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showAllFilters, setShowAllFilters] = useState(false);
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    mobile: "",
    emergency_code: "",
    gender: "",
    dob: "",
    past_ins_name: "",
    status: ""
  });

  const filterTimeoutRef = useRef(null);
  // const totalStudents = pagination?.totalItems || 0;
  // const activeStudents = studentData.filter(s => s.student?.status === "active").length;
  // const inactiveStudents = studentData.filter(s => s.student?.status === "inactive").length;

  // useEffect(() => {
  //   dispatch(fetchStudents({
  //     // page: pagination.currentPage,
  //     // limit: pagination.itemsPerPage,
  //   }));
  // }, [dispatch]);

  useEffect(() => {
    if (filterTimeoutRef.current) {
      clearTimeout(filterTimeoutRef.current);
    }

    filterTimeoutRef.current = setTimeout(() => {
      const hasActiveFilters = Object.values(filters).some(value => value !== '');

      if (hasActiveFilters) {
        const cleanFilters = Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== '')
        );

        dispatch(fetchStudentsByFilter({
          filters: cleanFilters,
          page: 1,
          // limit: pagination.itemsPerPage
        }));
        dispatch(setCurrentPage(1));
      } else {
        dispatch(fetchStudents({
          // page: pagination.currentPage,
          // limit: pagination.itemsPerPage
        }));
      }
    }, 500);

    return () => {
      if (filterTimeoutRef.current) {
        clearTimeout(filterTimeoutRef.current);
      }
    };
  }, []);
  const handleSubmitForm = (e) => {
    e.preventDefault();
    if (!editingStudent) return;

    dispatch(editStudent({ id: editingStudent, data: formState }))
      .unwrap()
      .then(() => {
        setShowForm(false);
        setEditingStudent(null);
        dispatch(fetchStudents({
          page: pagination.currentPage,
          limit: pagination.itemsPerPage,
        }));
      })
      .catch(err => console.error("Edit failed:", err));
  };


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const handleBackToTable = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  // const indexOfFirstItem =
  //   (pagination.currentPage - 1) * pagination.itemsPerPage;
  // const indexOfLastItem = indexOfFirstItem + pagination.itemsPerPage;

  const handleRowsPerPageChange = (e) => {
    dispatch(setItemsPerPage(Number(e.target.value)));
    dispatch(setCurrentPage(1));
  };

  const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= pagination.totalPages) {
      dispatch(setCurrentPage(pageNumber));

      const hasActiveFilters = Object.values(filters).some(value => value !== '');
      if (hasActiveFilters) {
        const cleanFilters = Object.fromEntries(
          Object.entries(filters).filter(([_, value]) => value !== '')
        );
        dispatch(fetchStudentsByFilter({
          filters: cleanFilters,
          page: pageNumber,
          limit: pagination.itemsPerPage
        }));
      } else {
        dispatch(fetchStudents({
          page: pageNumber,
          limit: pagination.itemsPerPage
        }));
      }
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => {
      const newFilters = { ...prev, [name]: value };
      console.log("Filters updated:", newFilters);
      return newFilters;
    });
    dispatch(setCurrentPage(1));
  };

  const clearAllFilters = () => {
    setFilters({
      id: '',
      name: '',
      status: '',
      email: ''
    });
    dispatch(setCurrentPage(1));
    dispatch(fetchStudents({
      page: 1,
      limit: pagination.itemsPerPage
    }));
  };

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { data = [] } = useSelector(state => state.students);

  const [filters, setFilters] = useState({
    name: "",
    status: "",
    email: ""
  });

  const columns = [
    { id: "id", label: "Student ID" },
    { id: "name", label: "Name" },
    { id: "email", label: "Email" },
    { id: "phone", label: "Phone" },
    { id: "gender", label: "Gender" },
    { id: "dob", label: "DOB" },
    { id: "actions", label: "Actions" },
  ];

  const columnVisibility = {
    id: true,
    name: true,
    email: true,
    phone: true,
    gender: true,
    dob: true,
    actions: true,
  };

  // useEffect(() => {
  //   dispatch(fetchStudents({
  //     page: pagination.currentPage,
  //     limit: pagination.itemsPerPage,
  //   }));
  // }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);

  const transformedData = (Array.isArray(data) ? data : []).map(item => ({
    id: item.student?.student_id,
    name: item.student?.name,
    email: item.user?.email,
    phone: item.user?.mobile,
    gender: item.student?.gender,
    dob: item.student?.dob
      ? new Date(item.student.dob).toLocaleDateString()
      : "-",
    raw: item,
  }));

  const handleOpenStudent = (row) => {
    dispatch(fetchStudentById(row.id))
      .unwrap()
      .then(res => {
        navigate("/students/student-details", { state: { student: res } });
      });
  };

  const handleDeleteStudent = (row) => {
    if (window.confirm("Delete this student?")) {
      dispatch(removeStudent({ id: row.id }));
    }
  };

  const cards = [
    {
      title: "Total Students",
      // value: totalStudents.toString(),
      percentage: 3.6,
      isPositive: true,
      subtitle: "Compare from last month",
      icon: Globe,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-200"
    },
    {
      title: "Active Students",
      // value: activeStudents.toString(),
      percentage: 2.4,
      isPositive: true,
      subtitle: "Compare from last month",
      icon: MapPin,
      color: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-200"
    },
    {
      title: "Inactive Students",
      // value: inactiveStudents.toString(),
      percentage: -1.2,
      isPositive: false,
      subtitle: "Compare from last month",
      icon: Activity,
      color: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-200"
    }
  ];

  return (
    <DashboardLayout>
      {!showForm ? (
        <div className="p-4 md:p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">Students</h1>
          </div>
          <div className="mb-6">
            <DataCards cards={cards} />
          </div>

          <Card className="overflow-hidden hover:shadow-md transition-all duration-200 border-[#e5e7eb] border-2 shadow-md">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-full sm:w-auto sm:flex-1 min-w-[200px] max-w-xl">
                    <label htmlFor="filterId" className="py-2">Student ID</label>
                    <input
                      id="filterId"
                      name="email"
                      placeholder="Filter by ID..."
                      className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
                      value={filters.email}
                      onChange={handleFilterChange}
                    />
                  </div>
                  <p
                    onClick={() => setShowAllFilters(!showAllFilters)}
                    className="mt-8 text-black text-sm hover:cursor-pointer hover:underline dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                  >
                    {showAllFilters ? 'Hide All' : 'Show All'}
                  </p>
                </div>
                {showAllFilters && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <label htmlFor="filterName">Name</label>
                        <input
                          id="filterName"
                          name="name"
                          placeholder="Filter by name..."
                          className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
                          value={filters?.name}
                          onChange={handleFilterChange}
                        />

                      </div>
                      <div className="space-y-2">
                        <label htmlFor="filterStatus">Status</label>
                        <select
                          id="filterStatus"
                          name="status"
                          className="w-full px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 dark:text-gray-200"
                          value={filters.status}
                          onChange={handleFilterChange}
                        >
                          <option value="">All Status</option>
                          <option value="active">Active</option>
                          <option value="inactive">Inactive</option>
                        </select>
                      </div>

                    </div>
                    <div className="flex justify-end mt-4">
                      <Button
                        onClick={clearAllFilters}
                        className="bg-black text-white hover:bg-black dark:bg-gray-700 dark:text-gray-200 dark:hover:bg-gray-600"
                      >
                        Clear All Filters
                      </Button>
                    </div>
                  </>
                )}

              </div>
              <div className="dark:border-gray-700 rounded-lg">
                <div className="w-full overflow-x-auto">
                  <DynamicTable
                    columns={columns}
                    data={transformedData}
                    columnVisibility={columnVisibility}
                    onOpen={handleOpenStudent}
                    onDelete={handleDeleteStudent}
                  />
                </div>

                <div className="flex items-center justify-between border-t border-gray-200 dark:border-gray-700 px-4 py-3 sm:px-6">
                  {/* <div className="flex items-center gap-4">
                    <select
                      value={pagination.itemsPerPage}
                      onChange={handleRowsPerPageChange}
                      className="rounded-md border-gray-300 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200 text-sm"
                    >
                      <option value={10}>10 rows</option>
                      <option value={20}>20 rows</option>
                      <option value={30}>30 rows</option>
                      <option value={50}>50 rows</option>
                    </select>
                    <p className="text-sm text-gray-700 dark:text-gray-300">
                      Showing <span className="font-medium">{indexOfFirstItem + 1}</span> to{' '}
                      <span className="font-medium">{Math.min(indexOfLastItem, pagination.totalItems)}</span>{' '}
                      of <span className="font-medium">{pagination.totalItems}</span> results
                    </p>
                  </div> */}
                  <div>
                    {/* <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                      <button
                        onClick={() => paginate(pagination.currentPage - 1)}
                        disabled={pagination.currentPage === 1}
                        className="relative inline-flex items-center rounded-l-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed dark:ring-gray-600 dark:hover:bg-gray-800 dark:text-gray-300"
                      >
                        <span className="sr-only">Previous</span>
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
                        </svg>
                      </button>
                      {[...Array(pagination.totalPages)].map((_, index) => (
                        <button
                          key={index}
                          onClick={() => paginate(index + 1)}
                          className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${pagination.currentPage === index + 1
                            ? 'z-10 bg-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600'
                            : 'text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0 dark:text-gray-300 dark:ring-gray-600 dark:hover:bg-gray-800'
                            }`}
                        >
                          {index + 1}
                        </button>
                      ))}
                      <button
                        onClick={() => paginate(pagination.currentPage + 1)}
                        disabled={pagination.currentPage === pagination.totalPages}
                        className="relative inline-flex items-center rounded-r-md px-2 py-2 text-gray-400 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:z-20 focus:outline-offset-0 disabled:opacity-50 disabled:cursor-not-allowed dark:ring-gray-600 dark:hover:bg-gray-800 dark:text-gray-300"
                      >
                        <span className="sr-only">Next</span>
                        <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                          <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
                        </svg>
                      </button>
                    </nav> */}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : (
        <div className="p-4 md:p-6">
          <div className="flex items-center gap-4 mb-6">
            <button onClick={handleBackToTable}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-xl md:text-2xl font-bold">
              Edit Student
            </h1>
          </div>

          <Card className="overflow-hidden hover:shadow-md transition-all duration-200 border-[#e5e7eb] border-2 shadow-md">
            <CardContent className="p-6">
              <form onSubmit={handleSubmitForm} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Status
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={formState.status}
                      onChange={handleInputChange}
                      className="w-full rounded-md border border-gray-300 p-2"
                      required
                    >
                      <option value="active">Active</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="status" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                      Delete Student
                    </label>
                    <select
                      id="status"
                      name="status"
                      value={formState.status}
                      onChange={handleInputChange}
                      className="w-full rounded-md border border-gray-300 p-2"
                      required
                    >
                      <option value="active">Delete</option>
                      <option value="inactive">Cancel</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end">
                  <Button type="submit" className="bg-black text-white hover:bg-black">
                    Update Student
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </DashboardLayout>
  );
};

export default Students;
