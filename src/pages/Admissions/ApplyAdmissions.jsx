import DashboardLayout from "@/components/DashboardLayout";
import { fetchAdmissionOpen } from "@/redux/slices/admissions/AdmissionsOpenSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/scolage.svg";

const ApplyAdmissions = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        data: admissions,
        pagination,
        isLoading,
    } = useSelector((state) => state.admissionOpen);

    useEffect(() => {
        dispatch(
            fetchAdmissionOpen({
                page: pagination.currentPage,
                limit: pagination.itemsPerPage,
            })
        );
    }, [dispatch, pagination.currentPage, pagination.itemsPerPage]);

    return (
        <DashboardLayout>
            <div >
                <h1 className="text-2xl font-bold mb-6">Admissions Open</h1>

                {isLoading && <p>Loading...</p>}

                {!isLoading && admissions?.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {admissions.map((item) => {
                            const institute =
                                item?.institute?.institutePrimaryDetails?.[0];
                            const degree = item?.degreeDetail;
                            const degreeType = degree?.degreeType;

                            return (
                                <div
                                    key={item.admission_open_id}
                                    className="bg-white rounded-xl shadow-md overflow-hidden"
                                >
                                    {/* Institute Image */}
                                    <img
                                        src={institute.institutePrimaryDetails?.clg_profile_image_link || logo}
                                        alt={institute?.name}
                                        className="w-full h-[200px]"
                                    />

                                    <div className="p-4">
                                        {/* Institute Name */}
                                        <h3 className="text-lg font-semibold text-gray-800">
                                            {institute?.name}
                                        </h3>

                                        {/* Domain */}
                                        <p className="text-xs text-gray-500">
                                            {institute?.domain_name}.{institute?.tld}
                                        </p>

                                        {/* Degree */}
                                        <p className="mt-2 text-sm font-medium text-gray-700">
                                            🎓 {degreeType?.degree}
                                        </p>

                                        {/* Admission Year */}
                                        <p className="text-sm text-gray-600">
                                            📅 Admission Year: {item?.admissionYear?.year}
                                        </p>

                                        {/* Description */}
                                        <p className="text-sm text-gray-500 mt-2">
                                            {degree?.description}
                                        </p>

                                        {/* Fees */}
                                        <div className="mt-3 text-sm">
                                            💰 Fees:{" "}
                                            <span className="font-medium">
                                                ₹{degree?.min_fee} – ₹{degree?.max_fee}
                                            </span>
                                        </div>

                                        {/* Seats */}
                                        <div className="mt-2 text-sm">
                                            🪑 Seats:{" "}
                                            <span className="font-medium">
                                                {item?.total_available_seats} / {degree?.no_of_seats}
                                            </span>
                                        </div>
                                        {/* <button
                                            onClick={() =>
                                                navigate(`/admissions/apply/${item.admission_open_id}`)
                                            }
                                            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold mt-4"
                                        >
                                            Apply
                                        </button> */}
                                        <button
                                            onClick={() =>
                                                navigate(`/admissions/apply/${item.admission_open_id}`, {
                                                    state: {
                                                        institute_id: item.institute_id,
                                                        degree_detail_id: item.degree_detail_id,
                                                    },
                                                })
                                            }
                                            className="w-full bg-indigo-600 text-white py-3 mt-3 rounded-xl font-semibold"
                                        >
                                            Apply
                                        </button>
                                    </div>
                                </div>
                            );
                        })}

                    </div>
                )}

                {!isLoading && admissions?.length === 0 && (
                    <p>No admissions available.</p>
                )}
            </div>
        </DashboardLayout>
    );
};

export default ApplyAdmissions;
