import './index.less';
import { Link, useNavigate, Outlet } from 'react-router-dom';
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

const Demo = () => {
    const navigation = useNavigate();

    return (
        <div className="app-demo">
            <div className="app-demo-body">
                <nav className="demo-nav">
                    <Button variant="ghost" onClick={() => navigation('/')}>
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        返回首页
                    </Button>
                    <ul>
                        <li>
                            <Link to={`api`}>请求接口</Link>
                        </li>
                    </ul>
                </nav>
                <main className="demo-body">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default Demo;
