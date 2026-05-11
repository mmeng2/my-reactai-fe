import { useParams } from 'react-router-dom';

export default function PixelOfficeView() {
    const { id } = useParams();
    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold">像素办公室详情页 - {id}</h1>
        </div>
    );
}
