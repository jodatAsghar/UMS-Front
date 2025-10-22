import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Loader from '../Loaders/Loader';
import "../../styles/_cardSearch.scss"
// import "../../styles/Stakeholder/_style.scss"
import "../../styles/_tileColors.scss";


interface CardSearchProps {
    searchTitle?:string,
    data?: any,
    clickHandler?: (element: any) => void;
}


const CardSearch: React.FC<CardSearchProps> = ({
    searchTitle,
    data,
    clickHandler
}) => {

    const [searchInput, setSearchInput] = useState('');
    const [ready, setReady] = useState(false);
    const [allData, setAllData] = useState<any>(data);
    const [filteredProjects, setFilteredProjects] = useState<any[]>([]);



    const handleSearchChange = (e: any) => {
        setSearchInput(e.target.value);
    };

    const localClickHandler=(data:any)=>{
            // console.log(data);
             clickHandler?.(data);
    }



    const loadProjects = (data: any[]) => {
        let listData: any[] = [];
        let groupedData: any[] = [];
        let index: number = -1;

        data.forEach((element: any) => {
            const project = element["name"];
            const id = element["id"];
            index = index + 1;

            if (project.toLowerCase().includes(searchInput.toLowerCase())) {
                listData.push(
                    <div key={"discpline-" + index} className={"tile-project tile-" + (index + 1)} id={id} onClick={() => localClickHandler(element)}>
                        <div className="text" key={"discpline-text-" + index}>
                            <h4 key={"discpline-header-" + index}>{project}</h4>
                            {/* {loadReport(element)} */}
                            <p className="animate-text" key={"discpline-hove-" + index}>{element["description"]}</p>
                        </div>
                    </div>
                );
            }

            if ((index + 1) % 5 === 0 || index === data.length - 1) { // Group every 4 items or the last group
                groupedData.push(
                    <div key={"group-" + index} className="wrap">
                        {listData}
                    </div>
                );
                listData = [];  // Reset the list for the next group
            }
        });

        setFilteredProjects(groupedData);
    };

    useEffect(() => {
        // ComSupportingServices.getProject().then((response: any) => {
        //     setProjectData(response.data);
        //     loadProjects(response.data);
        //     setReady(true);
        // }).catch((ex: any) => {
        //     console.log(ex);
        // });

        setReady(true);
    }, []);

    useEffect(() => {
        loadProjects(allData);
    }, [searchInput, allData]);

    return (
        ready ?
            <div className='cardSearch'>
                <div className="search-container">
                    <input
                        type="text"
                        placeholder={`Search ${searchTitle}.`}
                        value={searchInput}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                </div>
                <div className='groupTiles'>
                    {filteredProjects}
                </div>

            </div> : <Loader />
    );
}

export default CardSearch;
