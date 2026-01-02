import { baseUrl } from "@/apiurl/BaseUrl";
import axios from "axios";


const registerStudent = async (studentData) => {
    const response = await axios.post(`${baseUrl}/student`, studentData);
    return response.data;
};

const SignUpServices = {
    registerStudent,
};

export default SignUpServices;