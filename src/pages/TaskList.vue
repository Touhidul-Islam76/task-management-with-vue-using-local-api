 <script setup>
import { RouterLink } from 'vue-router';
import { useTaskStore } from '../stores/taskStore';
import { onMounted } from 'vue';
import { ref } from 'vue';


const tasks = ref([]);
const taskStore = useTaskStore();

const getTask = async ()=>{
    tasks.value = await taskStore.getTasks();
}

onMounted(()=>{
    getTask();
})

</script>

<template>
    <div class="content">
        <div class="container">
            <div class="row justify-content-center">
                <div class="col-md-12">
                    <div class="card w-90 p-4">
                        <div class="card-body d-flex justify-content-between align-items-center">
                            <h4>Task List</h4>
                            <RouterLink :to="{name: 'task-create'}" class="btn btn-primary">Add New Task</RouterLink>
                        </div>
                    </div>
                    <table class="table table-striped">
                        <thead> 
                        <tr>
                            <th scope="col">Title</th>
                            <th scope="col">Description</th>
                        </tr>
                        </thead>
                        <tbody>
                        <!-- Example task row -->
                        <tr v-for="task in tasks" :key="task.id">
                            <td>{{ task.title }}</td>
                            <td>{{ task.description }}</td>
                            
                        </tr>
                        <!-- More task rows will go here -->
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>