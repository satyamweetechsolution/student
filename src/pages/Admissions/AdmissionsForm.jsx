// import { useEffect, useState, useMemo } from "react";
// import { useLocation, useNavigate, useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import DashboardLayout from "@/components/DashboardLayout";
// import { fetchApplicationFields } from "@/redux/slices/admissions/ApplyAdmissionsSlices";
// import { addAdmissionForm } from "@/redux/slices/admissions/AdmissionFormSlices";

// const AdmissionsForm = () => {
//     const { admissionOpenId } = useParams();
//     const navigate = useNavigate();
//     const dispatch = useDispatch();
//     const location = useLocation();

//     const { institute_id, degree_detail_id } = location.state || {};
//     const studentId = localStorage.getItem("student_id");

//     const { fields, loading, error } = useSelector(
//         (state) => state.admissionField
//     );

//     const [formValues, setFormValues] = useState({});

//     useEffect(() => {
//         if (admissionOpenId) {
//             dispatch(fetchApplicationFields(admissionOpenId));
//         }
//     }, [dispatch, admissionOpenId]);

//     const handleChange = (fieldId, value) => {
//         setFormValues((prev) => ({
//             ...prev,
//             [fieldId]: value,
//         }));
//     };

//     const handleFileChange = (fieldId, files) => {
//         setFormValues((prev) => ({
//             ...prev,
//             [fieldId]: files,
//         }));
//     };

//     // const handleSubmit = () => {
//     //     const payload = {
//     //         student_id: studentId,
//     //         institute_id,
//     //         degree_detail_id,
//     //         admission_open_id: Number(admissionOpenId),
//     //         form_data: Object.keys(formValues).map((fieldId) => ({
//     //             application_form_field_id: Number(fieldId),
//     //             value: formValues[fieldId],
//     //         })),
//     //     };

//     //     dispatch(addAdmissionForm(payload));
//     // };

//     const handleSubmit = () => {
//         if (!admissionOpenId || !institute_id || !degree_detail_id) {
//             alert("Admission data missing");
//             return;
//         }

//         const payload = {
//             student_id: Number(studentId),
//             institute_id,
//             degree_detail_id,
//             admission_open_id: Number(admissionOpenId),
//             form_data: Object.keys(formValues).map((fieldId) => {
//                 let value = formValues[fieldId];

//                 if (Array.isArray(value)) {
//                     value = value.join(", ");
//                 }

//                 return {
//                     application_form_field_id: Number(fieldId),
//                     value,
//                 };
//             }),
//         };

//         dispatch(addAdmissionForm(payload))
//             .unwrap()
//             .then(() => {
//                 navigate("/admissions/applied");
//             })
//             .catch((err) => {
//                 alert(err?.message || "Failed to submit application");
//             });
//     };

//     return (
//         <DashboardLayout>
//             <div className="p-6 max-w-2xl mx-auto">
//                 <h1 className="text-xl font-bold mb-6">Admission Application Form</h1>

//                 {fields.map((field) => (
//                     <div key={field.application_form_field_id} className="mb-5">
//                         <label className="block mb-1 font-medium text-gray-800">
//                             {field.field_name}
//                             {field.is_required && <span className="text-red-500"> *</span>}
//                         </label>

//                         {field.is_input && !field.is_boolean && (
//                             <input
//                                 type="text"
//                                 placeholder={field.place_holder}
//                                 minLength={field.min_char || undefined}
//                                 maxLength={field.max_char || undefined}
//                                 onChange={(e) =>
//                                     handleChange(field.application_form_field_id, e.target.value)
//                                 }
//                                 className="w-full border rounded px-3 py-2 focus:ring-2 focus:ring-indigo-500"
//                             />
//                         )}

//                         {field.is_textarea && (
//                             <textarea
//                                 placeholder={field.place_holder}
//                                 minLength={field.min_char || undefined}
//                                 maxLength={field.max_char || undefined}
//                                 onChange={(e) =>
//                                     handleChange(field.application_form_field_id, e.target.value)
//                                 }
//                                 className="w-full border rounded px-3 py-2 h-24 focus:ring-2 focus:ring-indigo-500"
//                             />
//                         )}

//                         {field.is_dropdown && (
//                             <select
//                                 defaultValue=""
//                                 onChange={(e) =>
//                                     handleChange(field.application_form_field_id, e.target.value)
//                                 }
//                                 className="w-full border rounded px-3 py-2"
//                             >
//                                 <option value="" disabled>
//                                     {field.place_holder}
//                                 </option>
//                                 {field.dropdownValue?.map((opt) => (
//                                     <option key={opt.dropdown_value_id} value={opt.title}>
//                                         {opt.title}
//                                     </option>
//                                 ))}
//                             </select>
//                         )}

//                         {field.is_many_db_selection && (
//                             <div className="space-y-2">
//                                 {field.dropdownValue?.map((opt) => (
//                                     <label
//                                         key={opt.dropdown_value_id}
//                                         className="flex items-center gap-2"
//                                     >
//                                         <input
//                                             type="checkbox"
//                                             onChange={(e) => {
//                                                 setFormValues((prev) => {
//                                                     const prevArr =
//                                                         prev[field.application_form_field_id] || [];
//                                                     return {
//                                                         ...prev,
//                                                         [field.application_form_field_id]: e.target.checked
//                                                             ? [...prevArr, opt.title]
//                                                             : prevArr.filter((v) => v !== opt.title),
//                                                     };
//                                                 });
//                                             }}
//                                         />
//                                         <span>{opt.title}</span>
//                                     </label>
//                                 ))}
//                             </div>
//                         )}

//                         {field.is_boolean && (
//                             <div className="flex gap-6">
//                                 <label className="flex items-center gap-2">
//                                     <input
//                                         type="radio"
//                                         name={`bool_${field.application_form_field_id}`}
//                                         onChange={() =>
//                                             handleChange(field.application_form_field_id, true)
//                                         }
//                                     />
//                                     Yes
//                                 </label>

//                                 <label className="flex items-center gap-2">
//                                     <input
//                                         type="radio"
//                                         name={`bool_${field.application_form_field_id}`}
//                                         onChange={() =>
//                                             handleChange(field.application_form_field_id, false)
//                                         }
//                                     />
//                                     No
//                                 </label>
//                             </div>
//                         )}

//                         {field.is_image && (
//                             <input
//                                 type="file"
//                                 multiple={field.total_image > 1}
//                                 onChange={(e) =>
//                                     handleFileChange(
//                                         field.application_form_field_id,
//                                         e.target.files
//                                     )
//                                 }
//                                 className="w-full border rounded px-3 py-2"
//                             />
//                         )}

//                         {field.warning && (
//                             <p className="text-xs text-gray-500 mt-1">{field.warning}</p>
//                         )}
//                     </div>
//                 ))}

//                 <button
//                     onClick={handleSubmit}
//                     className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold mt-6"
//                 >
//                     Submit Application
//                 </button>
//             </div>
//         </DashboardLayout>
//     );
// };

// export default AdmissionsForm;



import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "@/components/DashboardLayout";
import { fetchApplicationFields } from "@/redux/slices/admissions/ApplyAdmissionsSlices";
import { addAdmissionForm } from "@/redux/slices/admissions/AdmissionFormSlices";

const AdmissionsForm = () => {
    const { admissionOpenId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const location = useLocation();

    const { institute_id, degree_detail_id } = location.state || {};
    const studentId = localStorage.getItem("student_id");

    const { fields } = useSelector((state) => state.admissionField);
    const [formValues, setFormValues] = useState({});

    useEffect(() => {
        if (admissionOpenId) {
            dispatch(fetchApplicationFields(admissionOpenId));
        }
    }, [dispatch, admissionOpenId]);

    const handleChange = (id, value) => {
        setFormValues((prev) => ({ ...prev, [id]: value }));
    };

    const handleSubmit = () => {
        const payload = {
            student_id: Number(studentId),
            institute_id,
            degree_detail_id,
            admission_open_id: Number(admissionOpenId),
            form_data: Object.keys(formValues).map((id) => ({
                application_form_field_id: Number(id),
                value: Array.isArray(formValues[id])
                    ? formValues[id].join(", ")
                    : formValues[id],
            })),
        };

        dispatch(addAdmissionForm(payload))
            .unwrap()
            .then(() => navigate("/admissions/applied"));
    };

    return (
        <DashboardLayout>
            <div className="max-w-3xl mx-auto">
                <h2 className="text-xl font-semibold mb-6 text-gray-800">
                    Admission Application
                </h2>

                {fields.map((field) => (
                    <div key={field.application_form_field_id} className="mb-2 flex gap-1 flex-col">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            {field.field_name}
                            {field.is_required && (
                                <span className="text-red-500"> *</span>
                            )}
                        </label>

                        {/* Text Input */}
                        {field.is_input && (
                            <input
                                type="text"
                                placeholder={field.place_holder}
                                onChange={(e) =>
                                    handleChange(
                                        field.application_form_field_id,
                                        e.target.value
                                    )
                                }
                                className="w-full border-2 border-gray-300 rounded-[8px] px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
                            />
                        )}

                        {/* Textarea */}
                        {field.is_textarea && (
                            <textarea
                                placeholder={field.place_holder}
                                onChange={(e) =>
                                    handleChange(
                                        field.application_form_field_id,
                                        e.target.value
                                    )
                                }
                                className="w-full border-2 border-gray-300 rounded-[8px] font-normal px-3 py-2 text-sm h-24 focus:ring-1 focus:ring-indigo-500"
                            />
                        )}

                        {/* Dropdown */}
                        {field.is_dropdown && (
                            <select
                                className="w-full border-2 border-gray-300 rounded-[8px] px-3 py-2 text-sm"
                                onChange={(e) =>
                                    handleChange(
                                        field.application_form_field_id,
                                        e.target.value
                                    )
                                }
                            >
                                <option value="">Select</option>
                                {field.dropdownValue?.map((opt) => (
                                    <option
                                        key={opt.dropdown_value_id}
                                        value={opt.title}
                                    >
                                        {opt.title}
                                    </option>
                                ))}
                            </select>
                        )}

                        {/* Checkbox */}
                        {field.is_many_db_selection && (
                            <div className="space-y-1">
                                {field.dropdownValue?.map((opt) => (
                                    <label
                                        key={opt.dropdown_value_id}
                                        className="flex items-center gap-2 text-sm"
                                    >
                                        <input
                                            type="checkbox"
                                            onChange={(e) => {
                                                setFormValues((prev) => {
                                                    const arr =
                                                        prev[
                                                        field
                                                            .application_form_field_id
                                                        ] || [];
                                                    return {
                                                        ...prev,
                                                        [field.application_form_field_id]:
                                                            e.target.checked
                                                                ? [...arr, opt.title]
                                                                : arr.filter(
                                                                    (v) =>
                                                                        v !==
                                                                        opt.title
                                                                ),
                                                    };
                                                });
                                            }}
                                        />
                                        {opt.title}
                                    </label>
                                ))}
                            </div>
                        )}

                        {/* Boolean */}
                        {field.is_boolean && (
                            <div className="flex gap-6 text-sm">
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name={`bool_${field.application_form_field_id}`}
                                        onChange={() =>
                                            handleChange(
                                                field.application_form_field_id,
                                                true
                                            )
                                        }
                                    />
                                    Yes
                                </label>
                                <label className="flex items-center gap-2">
                                    <input
                                        type="radio"
                                        name={`bool_${field.application_form_field_id}`}
                                        onChange={() =>
                                            handleChange(
                                                field.application_form_field_id,
                                                false
                                            )
                                        }
                                    />
                                    No
                                </label>
                            </div>
                        )}

                        {/* File */}
                        {field.is_image && (
                            <input
                                type="file"
                                multiple={field.total_image > 1}
                                className="w-full border-2 border-gray-300 rounded-[8px] px-3 py-2"
                                onChange={(e) =>
                                    handleChange(
                                        field.application_form_field_id,
                                        e.target.files
                                    )
                                }
                            />
                        )}

                        {field.warning && (
                            <p className="text-xs text-gray-500 mt-1">
                                {field.warning}
                            </p>
                        )}
                    </div>
                ))}

                <button
                    onClick={handleSubmit}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-[8px] font-medium mt-6"
                >
                    Submit Application
                </button>
            </div>
        </DashboardLayout>
    );
};

export default AdmissionsForm;
