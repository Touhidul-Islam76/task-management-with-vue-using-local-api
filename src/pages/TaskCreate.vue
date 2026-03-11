<script setup>
import { ref } from 'vue';
import { useTaskStore } from '../stores/taskStore';
import { useRouter } from 'vue-router';
    const router = useRouter();
    const taskStore = useTaskStore();
    const title = ref('');
    const description = ref('');
    const createTaskss = async()=>{
        const createTaskSuccess = await taskStore.createTask({
            title: title.value,
            description: description.value
        });

        if(createTaskSuccess){
            router.push({name:'tasks'});
        }
    }
</script>

<template>
    <div class="content">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-12">
                    <div class="card w-90 p-4 mb-4">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <h4>Task Create</h4>
                            <RouterLink :to="{name: 'tasks'}" class="btn btn-primary">All Task</RouterLink>
                        </div>
                    </div>
                    <form @submit.prevent="createTaskss">
                        <input
                            placeholder="title"
                            class="form-control animated fadeInUp"
                            type="text"
                            name="title"
                            v-model="title"
                        />
                        <br/>
                        <textarea
                           placeholder="description"
                            class="form-control animated fadeInUp mb-4"
                            type="text"
                            name="description"
                            v-model="description" 
                        ></textarea>
                        <button class="btn w-100 animated fadeInUp float-end btn-primary">
                Next
              </button>
                    </form>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>