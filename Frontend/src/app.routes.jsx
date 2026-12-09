import { createBrowserRouter, Navigate } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";
import CvStudio from "./features/cv/pages/CvStudio";
import TemplatesPage from "./features/cv/pages/TemplatesPage";
import MyResumes from "./features/cv/pages/MyResumes";
import Landing from "./features/landing/pages/Landing";

export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/",
        element: <Landing />
    },
    {
        path: "/interview-coach",
        element: <Protected><Home /></Protected>
    },
    {
        path: "/interview/:interviewId",
        element: <Protected><Interview /></Protected>
    },
    {
        path: "/cv-studio",
        element: <Protected><CvStudio /></Protected>
    },
    {
        path: "/cv-studio/:id",
        element: <Protected><CvStudio /></Protected>
    },
    {
        path: "/templates",
        element: <Protected><TemplatesPage /></Protected>
    },
    {
        path: "/my-resumes",
        element: <Protected><MyResumes /></Protected>
    },
    {
        path: "*",
        element: <Navigate to="/cv-studio" replace />
    }
]);
