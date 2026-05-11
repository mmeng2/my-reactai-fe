import { useState } from 'react';
import {getTestApi, getOfficeListApi} from "@/services";
import { Button } from "@/components/ui/button";

const DemoApi = () => {
    const [data, setData] = useState(null);

    const getApi = async () => {
        try {
            const res = await getTestApi();
            console.log('api res: ', res);
            setData(res?.data);
        } catch (e) {
        }
    }

    const handleGetOfficeList = async () => {
        try {
            const res = await getOfficeListApi();
            console.log('office api res: ', res);
            setData(res?.data);
        } catch (e) {
        }
    }

    return (
        <div style={{backgroundColor: '#fff', padding: '20px'}}>
            <Button onClick={getApi}>请求接口</Button>
            <Button onClick={handleGetOfficeList}>请求办公室列表接口</Button>
            <div className="mt-4">{JSON.stringify(data)}</div>
        </div>
    );
};

export default DemoApi;
