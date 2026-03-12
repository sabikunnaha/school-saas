import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import { router } from './Routes/Routes';
import { ThemeProvider } from './context/ThemeContaxt';
import { SidebarProvider } from './context/SidebarContaxt';

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <SidebarProvider>
       <StrictMode>
      <RouterProvider router={router} />,
    </StrictMode>
    </SidebarProvider>
  </ThemeProvider>
)

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <ThemeProvider>
//       <SidebarProvider>
//         <RouterProvider router={router} />
//       </SidebarProvider>
//     </ThemeProvider>
//   </React.StrictMode>
// );

