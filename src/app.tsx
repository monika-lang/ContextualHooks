import { createBrowserRouter, RouterProvider, Link } from "react-router-dom";

import HomePage from "./pages/home.js";
import ProfilePage from "./pages/profile.js";
import RootLayout from "./root_layout.js";
import React, { useState } from "react";
import OwnHooksPage from "./pages/own-hooks.js";
import { ThemeContext, ThemeProvider } from "./context/theme-context.js";
import WindowSizePage from "./pages/windowSizePage.js";
import FetchPage from "./pages/fetchPage.js";
import TogglePage from "./pages/TogglePage.js";
import PreviousValuePage from "./pages/PreviousValuePage.js";
import ClickOutsidePage from "./pages/ClickOutsidePage.js";
import OnlinePage from "./pages/OnlinePage.js";
import IntervalPage from "./pages/IntervalPAge.js";
import FormPage from "./pages/FormPage.js";


const NotFoundPage = () => <div>
    <h1 className="text-7xl text-red-950 uppercase font-bold">404 Not Found. </h1>
    <Link to='/'>Go gome</Link>
</div>

const router = createBrowserRouter([
    {
        path: '/',
        element: <RootLayout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: 'profile/:id',
                element: <ProfilePage />
            },
            {
                path: 'profile',
                element: <ProfilePage />
            },
            {
                path: 'own-hooks',
                element: <OwnHooksPage />
            },
            {
                path: "window-size",
                element: <WindowSizePage/>
            },
            {
                path: "use-fetch",
                element: <FetchPage/>
            },
            {
                path: "toggle",
                element: <TogglePage/>
            },
            {
                path: "previous",
                element: <PreviousValuePage/>
            },
            {
                path: "outside",
                element: <ClickOutsidePage/>
            },
            {
                path: "online",
                element: <OnlinePage/>
            },
            {
                path: "interval",
                element: <IntervalPage/>
            },
            {
                path: "form",
                element: <FormPage/>
            }
        ]
    },
    {
        path: '*',
        element: <NotFoundPage />
    }
])

const App: React.FC = () => {
    // const [theme, setTheme] = useState<'dark'|'light'>('light');
    // return (
    //     <ThemeContext.Provider value={theme}>
    //         <RouterProvider router={router} />
    //     </ThemeContext.Provider>
    // )

    return (
        <ThemeProvider>
            <RouterProvider router={router} />
        </ThemeProvider>
    )
}
export default App;