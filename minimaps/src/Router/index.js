import { createRouter, createWebHistory } from "vue-router";
import Login from "../views/login.vue"
import Register from "../views/Register.vue"
import AdminView from "../views/admin.vue"
import UserView from "../views/user.vue"
import canva from "../component/Canva.vue"
const routes = [
  { path: "/", component: Login },
  { path: "/login", component: Login },
  { path: "/register", component: Register },
  { path: "/user", component: UserView },
  { path: "/admin", component: AdminView },
  { path: "/canva", component: canva },
  
];

export default createRouter({
  history: createWebHistory(),
  routes
});
