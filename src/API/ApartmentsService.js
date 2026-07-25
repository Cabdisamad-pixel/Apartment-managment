import axios from "axios";

const BASE_URL = "http://localhost:8080/api/apartments";

// GET - soo qaad dhammaan apartments-ka
const GetApartments = async () => {
    try {
        const response = await axios.get(BASE_URL);

        console.log("Fetched apartments:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching apartments:", error);
        throw error;
    }
};

// GET - soo qaad hal apartment (id ahaan)
const GetApartmentById = async (id) => {
    try {
        const response = await axios.get(`${BASE_URL}/${id}`);

        console.log("Fetched apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching apartment:", error);
        throw error;
    }
};

// POST - abuur apartment cusub
// apartmentData tusaale: { unit: 101, floorId: 1, type: "1BHK", status: "vacant", rent: 15000 }
const CreateApartment = async (apartmentData) => {
    try {
        const response = await axios.post(BASE_URL, apartmentData);

        console.log("Created apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error creating apartment:", error);
        throw error;
    }
};

// PUT - update apartment jira (id ahaan)
const UpdateApartment = async (id, apartmentData) => {
    try {
        const response = await axios.put(`${BASE_URL}/${id}`, apartmentData);

        console.log("Updated apartment:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error updating apartment:", error);
        throw error;
    }
};

// DELETE - tirtir apartment (id ahaan)
const DeleteApartment = async (id) => {
    try {
        const response = await axios.delete(`${BASE_URL}/${id}`);

        console.log("Deleted apartment with id:", id);
        return response.data;
    } catch (error) {
        console.error("Error deleting apartment:", error);
        throw error;
    }
};

export {
    GetApartments,
    GetApartmentById,
    CreateApartment,
    UpdateApartment,
    DeleteApartment,
};