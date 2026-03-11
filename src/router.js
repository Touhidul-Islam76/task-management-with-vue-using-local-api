import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "login",
    component: () => import("./pages/LoginPage.vue")
  },
  {
    path: "/register",
    name: "register",
    component: () => import("./pages/RegistrationPage.vue")
  },
  {
    path: "/",
    component: () => import("./components/PanelLayout.vue"),
    children: [
      {
        path: "dashboard",
        name: "dashboard",
        component: () => import("./pages/DashboardPage.vue")
      },
      {
        path: "tasks",
        name: "tasks",
        component: () => import("./pages/TaskList.vue")
      },
      {
        path: "tasks/create",
        name: "task-create",
        component: () => import("./pages/TaskCreate.vue")
      }

    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;