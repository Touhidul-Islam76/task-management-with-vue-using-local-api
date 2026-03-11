import cogoToast from "cogo-toast";
import { defineStore } from "pinia";
import { ref } from "vue";
import apiClient from "../services/axiosClient";
import { useRouter } from "vue-router";
import router from "../router";

export const useAuthStore = defineStore('auth', () =>{
    const user = ref('');
    const token = ref( localStorage.getItem('token') || null );

    const register = async (credin) => {
        try{
            await apiClient.post('/auth/register', credin);
            cogoToast.success('Registration successful! Please login.',{
                position: 'top-right',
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

    } else {

        console.error("Registration error:", e);

        cogoToast.error("Registration failed. Please try again.",{
            position:"top-right"
        });

    }

            return false;

        }
    }

    const login = async (credin) => {
        try{
            const res = await apiClient.post('/auth/login', credin);
            console.log('main data', res);
            console.log('token data',res.data.data.token);
            if(res){
                const newtoken = res.data.data.token;
                localStorage.setItem("token", newtoken);
                token.value = newtoken;
                user.value = res.data.data.user;
                cogoToast.success('Login successful!',{
                    position: 'top-right',
                });
                return true;
            }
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
                }else{
                    cogoToast.error('Internal server error',{
                        position:"top-right"
                    })
                }
            }
            return false;
        }
    };

    const logout = async () => {
    try {

        await apiClient.post('/auth/user/logout');

        token.value = null;
        localStorage.removeItem('token');

        cogoToast.success('Logout successful!', {
            position: 'top-right',
        });

        router.push({ name: 'login' });

    } catch (e) {

        console.log(e);

        cogoToast.error('Logout failed. Please try again.', {
            position:"top-right"
        });

    }
};



    return {
        user,
        token,
        register,
        login,
        logout,
    }
});