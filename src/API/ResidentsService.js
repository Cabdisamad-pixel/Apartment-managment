
import axios from "axios";

const GetResidents = async () => {
    try {
        const response = await axios.get(
            "http://localhost:8080/api/residents"
        );

        console.log("Fetched residents:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching residents:", error);
        throw error;
    }
};

export { GetResidents };