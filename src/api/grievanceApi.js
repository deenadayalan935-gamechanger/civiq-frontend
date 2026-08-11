import axiosInstance from './axiosInstance';

export const submitGrievance = async (data) => {
    const response = await axiosInstance.post('/grievances', data);
    return response.data;
};

export const getMyGrievances = async () => {
    const response = await axiosInstance.get('/grievances/my');
    return response.data;
};

export const getGrievanceById = async (id) => {
    const response = await axiosInstance.get(`/grievances/${id}`);
    return response.data;
};

export const upvoteGrievance = async (id) => {
    const response = await axiosInstance.post(`/grievances/${id}/upvote`);
    return response.data;
};

export const removeUpvote = async (id) => {
    const response = await axiosInstance.delete(`/grievances/${id}/upvote`);
    return response.data;
};

export const reopenGrievance = async (id) => {
    const response = await axiosInstance.put(`/grievances/${id}/reopen`);
    return response.data;
};

export const getOfficerGrievances = async () => {
    const response = await axiosInstance.get('/officer/grievances');
    return response.data;
};

export const updateGrievanceStatus = async (id, data) => {
    const response = await axiosInstance.put(`/officer/grievances/${id}/status`, data);
    return response.data;
};

export const getAllGrievances = async () => {
    const response = await axiosInstance.get('/admin/grievances');
    return response.data;
};