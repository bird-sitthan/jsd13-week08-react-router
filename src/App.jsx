import { createBrowserRouter, RouterProvider} from "react-router-dom";

createBrowserRouter([
  {
  path: "/",
  element: <Layout />,
  children: [
    {path:"/", element: <Home />},
    {path:"about", element: <About />},
    {path:"contact", element: <Contact />},
    {path:"user/:userId", element: <UserProfile />},
    {path:"product", element: <Product />},
    {path:"Products/:productID", element: <ProductDetail />},
   ],
  },
]);

export default function App() {
  return <RouterProvider router={router}/>;
}