import type { ComponentType } from "react"
import Home from "../pages/Home";
import AuthForm from "../pages/Auth/AuthForm";
import Profile from "../pages/Profile";
import PageNotFound from "../pages/PageNotFound";
import ViewRoles from "../pages/ViewRoles";
import ViewPermissions from "../pages/ViewPermissions";
import Users from "../pages/Users";

interface AppRoute {
    path: string;
    component: ComponentType<any>;
    layout?: 'main' | 'auth';
    mode?: 'register' | 'login';
}

let routes:AppRoute[] = [
    {
        path: "/",
        component: Home,
        layout: 'main',
    },
    {
        path: "/profile",
        component: Profile,
        layout: 'main'
    },
    {
        path: "/users",
        component: Users,
        layout: 'main'
    },
    {
        path: "/roles",
        component: ViewRoles,
        layout: 'main'
    },
    {
        path: "/permissions",
        component: ViewPermissions,
        layout: 'main'
    },
    {
        path: "/login",
        component: AuthForm,
        layout: 'auth',
        mode: 'login'
    },
    {
        path: "/register",
        component: AuthForm,
        layout: 'auth',
        mode: 'register'
    },
    {
        path: "*",
        component: PageNotFound
    }
];

export default routes;