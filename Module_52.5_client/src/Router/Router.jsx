import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from "../Components/Home";
import Doctors from "../Components/Doctors";
import Root from "../Components/Root";
import Doctor from "../Components/Doctor";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/doctors',
                Component: Doctors,
                loader: () => fetch('http://localhost:3000/doctors')
            },
            {
                path: '/doctors/:id',
                Component: Doctor,
                loader: ({ params }) => fetch(`http://localhost:3000/doctors/${params.id}`)
            }
        ]
    },
]);

export default router;