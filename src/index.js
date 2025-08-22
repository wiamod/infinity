import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ErrorPage from './pages/ErrorPage';
import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import PLPPage from './pages/PLPPage';
import PDPPage from './pages/PDPPage';
import AboutPage from './pages/AboutPage';
import BlogPage from './pages/BlogPage';
import ArtikalPage from './pages/ArtikalPage';


let myRouter = createBrowserRouter([{
  path: "/",
  element: <App />,
  errorElement: <ErrorPage />,
  children:
    [

      {
        path:"/",
        element:<HomePage />
      },
      {
        path:"/collection",
        element:<CollectionPage />
      },
      {
        path:"/plp",
        element:<PLPPage />
      },
      {
        path:"/pdp",
        element:<PDPPage />
      },
      {
        path:"/about",
        element:<AboutPage />
      },
      {
        path:"/blog",
        element:<BlogPage />
      },
      {
        path:"/artikal",
        element:<ArtikalPage />
      },
      {
        path:"/error",
        element:<ErrorPage />

      }

    ]
}])


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
  <RouterProvider router={myRouter} />
  </React.StrictMode>
);

