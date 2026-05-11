import { Navigate } from 'react-router-dom';

import DemoApi from "./demo-api";

export const DemoChildren = [
    {
        path: '',
        element: <Navigate to="api" replace />,
    },
    { path: 'api', element: <DemoApi /> },
    { path: '*', element: '该页面不存在' },
];
