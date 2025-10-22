import React, { useEffect, useState } from 'react';
import UploadService from '../../services/Helper/UploadService';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import FileUpload from '../../models/Helper/FileUpload';
import { resourceUrl } from '../../models/Helper/Constants';
import { FaTrash } from 'react-icons/fa';


interface UploadAttachmentProps {
    id: string;
    type?: string;
    name?: string;
    hideUpload?:boolean;
}

const UploadAttachment: React.FC<UploadAttachmentProps> = ({ id, type, name , hideUpload }) => {
    const navigate = useNavigate();
    const [file, setFile] = useState<File | null>(null);
    const [evidance, setEvidance] = useState<any[]>([]);
    const [fileName, setFileName] = useState('');
    const [disabled, setDisabled] = useState(false);
    // const [id, setId] = useState(0);
    // const [type, setType] = useState('');

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = event.target.files ? event.target.files[0] : null;
        if (selectedFile) {
            setFile(selectedFile);
        }
    };


    const loadImage = (e: any) => {
        e.preventDefault();
        let name = e.currentTarget.id;
        let path = resourceUrl + type +"/" + name;
        if (name.indexOf(".pdf") >-1){
            window.open(path, '_blank');
        }
        else{
            Swal.fire({
                imageUrl: path,
                imageHeight: 400,
                imageWidth: 400,
                imageAlt: "A tall image"
            });
        }
        
    }

    const settingValues=(response:any)=>{
        let result:any = response.data;
        setEvidance(result);
        if(result.length > 10){
            setDisabled(true);
        }
        else{
            setDisabled(false);
        }
    }

    const handleSubmit = async (event: React.FormEvent) => {
        event.preventDefault();
        if (!file) {
            console.error('No file selected');
            return;
        }
        const formData: FileUpload = {
            id: parseInt(id),
            name: (fileName == "") ? "Attachment" : fileName,
            file: file,
            type: type
        };
        try {
            // UploadService.uploadAttachment(formData).then((response: any) => {
            //     Swal.fire("Attachment Saved!", "You clicked the button", "success").then((e) => {
            //         // navigate("/employees/info");
            //         settingValues(response);
            //     });

            // }).catch((response: any) => {

            // });

            // Handle successful upload
            console.log('File uploaded successfully');
        } catch (error) {
            console.error('Error uploading file:', error);
        }
    };

    useEffect(() => {
        getAttachmentList();
    }, []);

    const trashClickHandler = async (event: React.FormEvent) => {
        event.preventDefault();
        let delid = event.currentTarget.id;


        let obj: any = {};
        obj.id = delid;
        obj.type = type;

        try {
            // UploadService.delEvidance(obj).then((response: any) => {
            //     Swal.fire("Attachment Deleted!", "You clicked the button", "success").then((e) => {
            //         // navigate("/employees/info");
            //         settingValues(response);
            //     });

            // }).catch((response: any) => {

            // });

            // Handle successful upload
            console.log('File uploaded successfully');
        } catch (error) {
            console.error('Error uploading file:', error);
        }
    };



    const getAttachmentList = () => {

        let obj: any = {};
        obj.id = id;
        obj.type = type;

        // UploadService.getAttachmentList(obj).then((response: any) => {
        //     settingValues(response);

        // }).catch((response: any) => {

        // });

    }

    return (
        <main className={(hideUpload)?' upload-management hide-Upload':'upload-management'}>
            <article>
                <h3>Attachments</h3>
                <div>
                    <div className="todo-list">
                        {evidance.map((evd, index) => (
                            <div className="todo">
                                <span className='todo-text' onClick={loadImage} id={evd.attachment}>{evd.name}</span>
                                <button id={evd.id} onClick={trashClickHandler}  className={(hideUpload)?'hide-Upload':''}><FaTrash /></button>
                            </div>
                        ))}
                    </div>
                </div>
                
                    <form onSubmit={handleSubmit}  >
                        <div>Please Make sure that Data is only in  ".jpg", ".png", ".jpeg" , ".pdf"</div>
                        <div>
                            <label>Name:</label>
                            <input type="text" value={fileName} onChange={(e) => setFileName(e.target.value)} />
                        </div>
                        <div>
                            <label>File:</label>
                            <input type="file" onChange={handleFileChange} />
                        </div>
                        <button type="submit" disabled={disabled}>Upload</button>
                    </form>
               
            </article>
        </main>
    );
};

export default UploadAttachment;
