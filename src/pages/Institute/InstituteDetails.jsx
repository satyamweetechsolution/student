import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { fetchInstituteById } from "@/redux/slices/institute/InstituteSlice";

const MENU = [
    { key: "primary", label: "Primary Details" },
    { key: "highlights", label: "Highlights" },
    { key: "infrastructure", label: "Infrastructure" },
    { key: "degree", label: "Degrees" },
    { key: "staff", label: "Staff Management" },
    { key: "shift", label: "Shifts" },
    { key: "eligibility", label: "Eligibility" },
    { key: "location", label: "Location" },
    { key: "phone", label: "Phone" },
    { key: "email", label: "Email" },
    { key: "social", label: "Social Media" },
    { key: "youtube", label: "YouTube Links" },
    { key: "images", label: "Images" },
    { key: "3d", label: "3D Images" },
    { key: "gallery", label: "Gallery" },
];

const InstituteDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const [activeTab, setActiveTab] = useState("primary");
    const { currentItem, isLoading } = useSelector(
        (state) => state.institute
    );

    useEffect(() => {
        if (id) dispatch(fetchInstituteById(id));
    }, [id, dispatch]);

    const mapping = currentItem?.instituteMapping?.[0];

    if (isLoading) return <DashboardLayout>Loading...</DashboardLayout>;

    return (
        <DashboardLayout>
            <div className="grid md:gap-4 gap-4">
                <aside className="w-full overflow-x-auto flex gap-2 bg-white border-2 rounded-[8px] border-gray-300 p-3">
                    {MENU.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setActiveTab(item.key)}
                            className={`flex-shrink-0 px-4 py-2 rounded-[8px] border-gray-300 text-sm 
                                ${activeTab === item.key
                                    ? "bg-blue-100 text-blue-700 font-medium"
                                    : "hover:bg-gray-100"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </aside>

                <section className="grid  rounded-[8px]">
                    {(activeTab === "primary") && (
                        <CollegeDetails
                            primaryData={mapping?.institutePrimaryDetails}
                            basicData={mapping?.InstituteBasicDetails}
                            activeTab={activeTab}
                        />
                    )}

                    {activeTab === "highlights" && (
                        <Highlights data={mapping?.instituteHighlights?.details} />
                    )}

                    {activeTab === "infrastructure" && (
                        <Infrastructure data={mapping?.instituteInfrastructure?.details} />
                    )}

                    {activeTab === "degree" && (
                        <Degrees data={mapping?.instituteDegree?.details} />
                    )}

                    {activeTab === "staff" && (
                        <Staff data={mapping?.instituteStaffManagement?.staffManagement} />
                    )}

                    {activeTab === "shift" && (
                        <Shifts data={mapping?.instituteShift?.details} />
                    )}

                    {activeTab === "eligibility" && (
                        <Eligibility data={mapping?.eligibility} />
                    )}

                    {activeTab === "location" && (
                        <Location data={mapping?.InstituteLocationsDetails} />
                    )}

                    {activeTab === "phone" && (
                        <Phones data={mapping?.institutePhone?.institutePhoneDetails} />
                    )}

                    {activeTab === "email" && (
                        <Emails data={mapping?.instituteEmail?.details} />
                    )}

                    {activeTab === "social" && (
                        <SocialMedia data={mapping?.instituteSocialMedia?.instituteSocialMediaDetails} />
                    )}

                    {activeTab === "youtube" && (
                        <YouTube data={mapping?.instituteYoutubeLink?.details} />
                    )}

                    {activeTab === "images" && (
                        <Images data={mapping?.instituteImage?.instituteImageDetail} />
                    )}

                    {activeTab === "3d" && (
                        <Images3D data={mapping?.Institute3DImage?.Institute3DImageDetails} />
                    )}

                    {activeTab === "gallery" && (
                        <Gallery data={mapping?.instituteGallery?.gallery} />
                    )}
                </section>
            </div>
        </DashboardLayout>
    );
};

export default InstituteDetails


const CollegeDetails = ({ primaryData, basicData, activeTab }) => {
    if (!primaryData && !basicData) return <p className="text-center">No data</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Primary Details</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                {activeTab === "primary" && primaryData && (
                    <div className=" grid gap-2">
                        {/* PRIMARY TAB */}
                        <label className="font-semibold">Name</label>
                        <p className="border-2 p-1.5 border-gray-300 rounded-[8px] w-full text-[#374151]">
                            {primaryData.name}
                        </p>
                        <span className="font-semibold">Website</span>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full">

                            <a
                                href={`https://www.${primaryData.domain_name}${primaryData.tld}`}
                                target="_blank"
                                rel="noopener noreferrer"   
                                className="text-blue-600 underline break-all"
                            >
                                www.{primaryData.domain_name}{primaryData.tld}
                            </a>
                        </p>

                        {/* Basic TAB */}
                        <span className="font-semibold">Slogan</span>
                        <p className="border-2 border-gray-300 rounded-[8px] text-[#374151] p-2 w-full">
                            {basicData.slogan}
                        </p>

                        <span className="font-semibold">About</span>
                        <p className="border-2 border-gray-300 rounded-[8px] text-[#374151] p-2 w-full">
                            {basicData.more_info}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

const Location = ({ data }) => {
    if (!data) return <p className="text-center">No location data</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Location</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">

                <div className="grid gap-2">

                    <div className="grid gap-2">
                        <p className="font-semibold">address</p>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{data.address}</p>
                    </div>
                    <div className="grid gap-2">
                        <p className="font-semibold">City, State</p>
                        <p className="border-2 border-gray-300 rounded-[8px] text-[#374151] p-2 w-full">{data.city?.name}, {data.state?.name}</p>
                    </div>
                    <a
                        href={data.google_map_link}
                        target="_blank"
                        className="text-blue-600 underline"
                    >
                        View on Map
                    </a>
                </div>
            </div>
        </div>
    );
};

const Highlights = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No highlights</p>;

    return (
        <div className="grid gap-6">
            <span className="font-semibold">Highlights</span>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                <div className="grid gap-2">
                    {data.map((h) => (
                        <div key={h.institute_highlights_details_id} className="grid gap-2">
                            <h3 className="font-semibold">Highlight Name</h3>
                            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">
                                {h.instituteHighlightsType?.name}
                            </p>
                            <h3 className="font-semibold">Highlight Description</h3>
                            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">
                                {h.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Infrastructure = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No infrastructure</p>;

    return (
        <div className="grid gap-6">
            <span className="font-semibold">Infrastructure</span>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full grid gap-4">
                {data.map((i) => (
                    <div key={i.infra_id}
                        className=" w-full font-semibold flex max-sm:flex-row gap-4">
                        <img
                            src={i.infraType?.icon}
                            alt="infraType"
                            className="w-28 h-24 rounded-xl"
                        />
                        <div className="flex flex-col gap-2 w-full">
                            <span className="font-semibold">Infrastructure Name</span>
                            <span className="text-[#374151] font-normal border-2 border-gray-300 rounded-xl w-full p-2">infrastructure name {i.infraType?.name}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Degrees = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No degrees</p>;

    return (
        <div className="grid gap-6">
            <span className="font-semibold">Degrees</span>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                {data.map((d) => (
                    <div key={d.degree_detail_id}
                        className="flex gap-2 flex-col"
                    >
                        <p className="font-semibold">Degree Name</p>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2">{d.degreeType?.degree}</p>
                        <span className="font-semibold">Description</span>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{d.description}</p>
                        <p className="font-semibold">Fees Range</p>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold"> <span className="font-normal text-[#374151]">₹{d.min_fee}</span> – <span className="font-normal text-[#374151]">₹{d.max_fee}</span></p>
                        <p className="font-semibold">Number of Seats</p>
                        <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]"> {d.no_of_seats}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Staff = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No staff data</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Staff Management</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                <div className="flex flex-col gap-2">
                    {data.map((s, index) => (
                        <div key={index}
                            className="w-full font-semibold flex xl:flex-row lg:flex-row md:flex-col max-sm:flex-col gap-4">
                            <img
                                src={s.profi}
                                className="md:w-60 md:h-48 rounded-xl"
                            />
                            <div className="grid gap-2 w-full">
                                <span className="font-semibold">Name</span>
                                <p className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{s.name}</p>
                                <span className="font-semibold">About</span>
                                <p className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{s.about}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Shifts = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No shift data</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Shifts</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                <div className="">
                    {data.map((s) => (
                        <div key={s.institute_shift_details_id}
                            className="w-full font-semibold flex items-center gap-2">
                            <div className="flex flex-col gap-2 w-full">
                                <span className="font-semibold">Starting Hours</span>
                                <span className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{s.starting_hours}</span>
                                <span className="font-semibold">Ending Hours</span>
                                <span className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{s.ending_hours}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Eligibility = ({ data }) => {
    if (!data) return <p className="text-center">No eligibility data</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Eligibility</h3>
            <div>
                <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                    <div className="w-full font-semibold flex gap-2 flex-col">
                        <span className="font-semibold">Criteria</span>
                        <p className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]"> {data.eligibility_criteria}</p>
                        <span className="font-semibold">Fee Terms</span>
                        <p className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{data.fee_terms}</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

const Emails = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No emails</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Email Addresses</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                <div className="space-y-2">
                    {data.map((e) => (
                        <div
                            key={e.institute_emails_details_id}
                            className="md:flex items-center md:gap-2 w-full"
                        >
                            <div className="flex flex-col gap-2 w-full">
                                <span className="font-semibold">
                                    {e.emailType?.title}
                                </span>
                                <p className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151] break-all">
                                    {e.email}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const Phones = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No phone numbers</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Phone Numbers</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full">
                <div className="">
                    {data.map((p) => (
                        <div key={p.institute_phone_details_id}
                            className="w-full font-semibold flex items-center gap-2">
                            <div className="flex flex-col gap-2 w-full">
                                <span className="font-semibold">{p.institutePhoneTypes?.title}</span>
                                <span className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151]">{p.number}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const SocialMedia = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No social media links</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Social Media</h3>
            <div className="space-y-2">
                {data.map((s, i) => (
                    <div key={i} className="border-2 border-gray-300 p-2 rounded-[8px] break-all">
                        {JSON.stringify(s)}
                    </div>
                ))}
            </div>
        </div>
    );
};

const YouTube = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No YouTube links</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">YouTube Links</h3>
            <div className="border-2 border-gray-300 rounded-xl p-4 xl:w-2/5 lg:w-3/4 w-full flex flex-col gap-2">
                {data.map((y) => (
                    <div key={y.institute_youtube_link_details_id}
                        className="w-full font-semibold flex items-center gap-2">
                        <div className="font-normal border-2 border-gray-300 rounded-[8px] p-2 w-full text-[#374151] gap-2">
                            <a
                                href={y.youtube_link_url}
                                target="_blank"
                                className="text-blue-600  break-all"
                            >
                                {y.youtube_link_url}
                            </a>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Images = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No images</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">Images</h3>
            <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-2">
                {data.map((img) => (
                    <div className="border-2 border-gray-300 rounded-[8px] p-4 font-semibold gap-2">
                        <div className="border-2 border-gray-300 rounded-[8px]">
                            <img
                                key={img.institute_image_details_id}
                                src={img.image_url}
                                className="w-full h-full rounded-[8px]"
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const Images3D = ({ data = [] }) => {
    if (!data.length) return <p className="text-center">No 3D images</p>;

    return (
        <div className="grid gap-6">
            <h3 className="font-semibold">3D Images</h3>
            <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-1 gap-2">
                {data.map((img) => (
                    <div className="border-2 border-gray-300 rounded-[8px] p-2 font-semibold gap-2">
                        <img
                            key={img.institute_3D_image_details_id}
                            src={img.image_url}
                            className="h-auto w-full rounded-[10px]"
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

const Gallery = ({ data }) => {
    if (!data) return <p className="text-center">No gallery</p>;
    return <div>{JSON.stringify(data)}</div>;
}; 