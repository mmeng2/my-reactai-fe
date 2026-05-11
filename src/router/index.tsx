import { Navigate, createHashRouter } from 'react-router-dom';
import ErrorPage from '@/page/error';
import Demo from "@/page/demo";
import {DemoChildren} from "@/page/demo/index.router";
// 模块
import PixelOfficeList from "@/page/pixel-office-list";
import PixelOfficeView from '@/page/pixel-office-view';

const router = createHashRouter([
    {
        path: '/',
        element: <Navigate to="/pixel-office" replace />,
    },
    {
        path: '/pixel-office',
        element: <PixelOfficeList />,
    },
    {
        path: '/pixel-office/:id',
        element: <PixelOfficeView />,
    },
    {
        path: '/demo',
        element: <Demo />,
        children: DemoChildren,
    },
    {
        path: '*',
        element: <ErrorPage />,
    },
]);

export default router;
