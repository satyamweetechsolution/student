import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { fetchInstituteById } from "@/redux/slices/institute/InstituteSlice";

const MENU = [
    { key: "primary", label: "Primary Details" },
    { key: "basic", label: "Basic Details" },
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
            <div className="flex max-sm:flex-col md:gap-4 gap-2">
                <aside className="md:w-64 w-full grid max-sm:grid-cols-2 bg-white border-2 rounded-[8px] border-gray-300 p-3 space-y-1">
                    {MENU.map((item) => (
                        <button
                            key={item.key}
                            onClick={() => setActiveTab(item.key)}
                            className={`w-full text-left px-3 py-2 rounded-[8px] border-gray-300 text-sm
                                ${activeTab === item.key
                                    ? "bg-blue-100 text-blue-700 font-medium"
                                    : "hover:bg-gray-100"
                                }`}
                        >
                            {item.label}
                        </button>
                    ))}
                </aside>
                <section className="flex-1 bg-white border-2 rounded-[8px] border-gray-300 p-4">
                    {activeTab === "primary" && (
                        <PrimaryDetails data={mapping?.institutePrimaryDetails} />
                    )}
                    {activeTab === "basic" && (
                        <BasicDetails data={mapping?.InstituteBasicDetails} />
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

const PrimaryDetails = ({ data }) => {
    if (!data) return <p>No data</p>;

    return (
        <div className="space-y-2">
            <h3 className="font-semibold">{data.name}</h3>
            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full"><span className="font-semibold text-black">Domain: </span> {data.domain_name}</p>
            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full"><span className="font-semibold text-black">TLD: </span> {data.tld}</p>
        </div>
    );
};

const BasicDetails = ({ data }) => {
    if (!data) return <p>No basic details</p>;

    return (
        <div className="space-y-1">
            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full"><span className="font-semibold text-black">Slogan: </span> {data.slogan}</p>
            <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full"><span className="font-semibold text-black">About: </span> {data.more_info}</p>
        </div>
    );
};

const Location = ({ data }) => {
    if (!data) return <p>No location data</p>;

    return (
        <div className="space-y-1">
            <p>{data.address}</p>
            <p>{data.city?.name}, {data.state?.name}</p>
            {/* <a
                href={data.google_map_link}
                target="_blank"
                className="text-blue-600 text-sm"
            >
                View on Map
            </a> */}
        </div>
    );
};

const Highlights = ({ data = [] }) => {
    if (!data.length) return <p>No highlights</p>;

    return (
        <ul className="space-y-2">
            {data.map((h) => (
                <li key={h.institute_highlights_details_id} className="space-y-2">
                    <h3 className="font-semibold mb-1">Highlight Name</h3>
                    <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold">
                        {h.instituteHighlightsType?.name}
                    </p>
                    <h3 className="font-semibold mb-1">Highlight Description</h3>
                    <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full">
                        {h.description}
                    </p>
                </li>
            ))}
        </ul>
    );
};

const Infrastructure = ({ data = [] }) => {
    if (!data.length) return <p>No infrastructure</p>;

    return (
        <div className="grid md:grid-cols-2 gap-3">
            {data.map((i) => (
                <div key={i.infra_id}
                    className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold flex md:items-center items-start max-sm:flex-col gap-2">
                    <img
                        src={i.infraType?.icon}
                        alt=""
                        className="w-10 h-10"
                    />
                    <span>{i.infraType?.name}</span>
                </div>
            ))}
        </div>
    );
};

const Degrees = ({ data = [] }) => {
    if (!data.length) return <p>No degrees</p>;

    return (
        <div className="space-y-2">
            {data.map((d) => (
                <div key={d.degree_detail_id}
                    className="flex gap-2 flex-col"
                >
                    <p className="font-semibold">Degree Name</p>
                    <p className="border-2 border-gray-300 rounded-[8px] p-2">{d.degreeType?.degree}</p>
                    <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold">Fees: <span className="font-normal">₹{d.min_fee}</span> – <span className="font-normal">₹{d.max_fee}</span></p>
                    <p className="border-2 border-gray-300 rounded-[8px] p-2 w-full">Seats: {d.no_of_seats}</p>
                </div>
            ))}
        </div>
    );
};

const Staff = ({ data = [] }) => {
    if (!data.length) return <p>No staff data</p>;

    return (
        <div className="space-y-3">
            {data.map((s, index) => (
                <div key={index}
                    className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold flex md:items-center items-start max-sm:flex-col gap-2">
                    <img
                        src={s.profi}
                        className="w-12 h-12 rounded-full"
                    />
                    <div>
                        <p className="font-medium">{s.name}</p>
                        <p className="text-sm text-gray-600">{s.about}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

const Shifts = ({ data = [] }) => {
    if (!data.length) return <p>No shift data</p>;

    return (
        <ul className="space-y-2">
            {data.map((s) => (
                <li key={s.institute_shift_details_id}
                    className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold flex items-center gap-2">
                    <div className="flex flex-col">
                        <span className="font-normal">
                            <span className="font-semibold">Starting Hours:</span> {s.starting_hours}
                        </span>
                        <span className="font-normal"><span className="font-semibold">ending_hours:</span> {s.ending_hours}</span>
                    </div>
                </li>
            ))}
        </ul>
    );
};

const Eligibility = ({ data }) => {
    if (!data) return <p>No eligibility data</p>;

    return (
        <div className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold flex gap-2 flex-col">
            <p className="font-normal"><span className="font-semibold">Criteria:</span> {data.eligibility_criteria}</p>
            <p className="font-normal"><span className="font-semibold">Fee Terms:</span> {data.fee_terms}</p>
        </div>
    );
};

const Emails = ({ data = [] }) => {
    if (!data.length) return <p>No emails</p>;

    return (
        <ul className="space-y-2">
            {data.map((e) => (
                <li
                    key={e.institute_emails_details_id}
                    className="border-2 border-gray-300 rounded-[8px] md:flex items-center md:gap-2 p-2 w-full"
                >
                    <span className="font-semibold">
                        {e.emailType?.title}:
                    </span>

                    <p className="font-normal break-all">
                        {e.email}
                    </p>
                </li>
            ))}

        </ul>
    );
};

const Phones = ({ data = [] }) => {
    if (!data.length) return <p>No phone numbers</p>;

    return (
        <ul className="space-y-2">
            {data.map((p) => (
                <li key={p.institute_phone_details_id}
                    className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold md:flex items-center gap-2">
                    <span className="font-semibold">
                        {p.institutePhoneTypes?.title} :
                    </span>
                    <p className="font-normal break-all">{p.number}</p>

                </li>
            ))}
        </ul>
    );
};

const SocialMedia = ({ data = [] }) => {
    if (!data.length) return <p>No social media links</p>;

    return (
        <ul className="space-y-2">
            {data.map((s, i) => (
                <li key={i} className="border-2 border-gray-300 p-2 rounded-[8px] break-all">
                    {JSON.stringify(s)}
                </li>
            ))}
        </ul>
    );
};

const YouTube = ({ data = [] }) => {
    if (!data.length) return <p>No YouTube links</p>;

    return (
        <ul className="space-y-2">
            {data.map((y) => (
                <li key={y.institute_youtube_link_details_id}
                    className="border-2 border-gray-300 rounded-[8px] p-2 w-full font-semibold flex items-center gap-2">
                    <a
                        href={y.youtube_link_url}
                        target="_blank"
                        className="text-blue-600  break-all"
                    >
                        {y.youtube_link_url}
                    </a>
                </li>
            ))}
        </ul>
    );
};

const Images = ({ data = [] }) => {
    if (!data.length) return <p>No images</p>;

    return (
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-2">
            {data.map((img) => (
                <div className="border-2 border-gray-300 rounded-[8px] p-2 font-semibold gap-2">
                    <img
                        key={img.institute_image_details_id}
                        src={img.image_url}
                        className=" w-full h-full"
                    />
                </div>
            ))}
        </div>
    );
};

const Images3D = ({ data = [] }) => {
    if (!data.length) return <p>No 3D images</p>;

    return (
        <div className="grid xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 gap-2">
            {data.map((img) => (
                <div className="border-2 border-gray-300 rounded-[8px] p-2 font-semibold gap-2">
                    <img
                        key={img.institute_3D_image_details_id}
                        src={img.image_url}
                        className="h-full w-full"
                    />
                </div>
            ))}
        </div>
    );
};

const Gallery = ({ data }) => {
    if (!data) return <p>No gallery</p>;
    return <div>{JSON.stringify(data)}</div>;
};


