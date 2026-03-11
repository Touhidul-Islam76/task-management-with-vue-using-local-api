import cogoToast from "cogo-toast";
import { defineStore } from "pinia";
import { ref } from "vue";
import apiClient from "../services/axiosClient";


export const useTaskStore = defineStore('task', () =>{
    const getTasks = async ()=>{
    try{
        const res = await apiClient.get('/auth/tasks');
        console.log('task data',res);
        console.log('single data',res.data.data);
        return res.data.data;
        
    }catch(e){
        console.error("Error fetching tasks:", e);
        cogoToast.error("Failed to fetch tasks. Please try again.",{
            position:"top-right"
        });
        return [];
    }
    };

    const createTask = async (create)=>{
        try{
            await apiClient.post('/auth/tasks', create);
            cogoToast.success('Task created successfully!',{
                position:"top-right"
            });
            return true;
        }catch(e){
            if (e.response?.status === 422) {
        const errors = e.response?.data?.errors;

        if (errors) {
            Object.values(errors).forEach((field) => {
                field.forEach((msg) => {
                    cogoToast.error(msg,{
                        position:"top-right"
                    });
                });
            });
        }
    }
        }
    }

return {
    getTasks, 
    createTask
}
});