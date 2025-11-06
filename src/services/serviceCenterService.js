import serviceCenterApi from './serviceCenterApi';

export const getAllServiceCenters = () => serviceCenterApi.get('/ServiceCenter/centers');
export const addServiceCenter = (data) => serviceCenterApi.post('/ServiceCenter/add-center', data);
export const updateServiceCenter = (id, data) => serviceCenterApi.put(`/ServiceCenter/update-center/${id}`, data);
export const deleteServiceCenter = (id) => serviceCenterApi.delete(`/ServiceCenter/delete-center/${id}`);

export const getAllMechanics = () => serviceCenterApi.get('/ServiceCenter/mechanics');
export const addMechanic = (data) => serviceCenterApi.post('/ServiceCenter/add-mechanic', data);
export const updateMechanic = (id, data) => serviceCenterApi.put(`/ServiceCenter/update-mechanic/${id}`, data);
export const deleteMechanic = (id) => serviceCenterApi.delete(`/ServiceCenter/delete-mechanic/${id}`);

export const getAllServiceTypes = () => serviceCenterApi.get('/ServiceCenter/service-types');
export const addServiceType = (data) => serviceCenterApi.post('/ServiceCenter/add-service-type', data);
export const updateServiceType = (id, data) => serviceCenterApi.put(`/ServiceCenter/update-service-type/${id}`, data);
export const deleteServiceType = (id) => serviceCenterApi.delete(`/ServiceCenter/delete-service-type/${id}`);

export const assignServiceType = (data) => serviceCenterApi.post('/ServiceCenter/assign-service-type', data);