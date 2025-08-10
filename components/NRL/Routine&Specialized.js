import React from 'react'
import style from "./Routine.module.css"

const routine = [
    {
        id: 1,
        name: "Biochemistry",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/ff06c48c-2253-4a38-8cc3-f43a5eceef22.png",
    },
    {
        id: 2,
        name: "Immunoassays",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/8cf86493-a968-4d05-9839-561b85ebcd61.png",
    },
    {
        id: 3,
        name: "Serology & Immunology",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/985b49df-9479-4034-971b-d332e21bec76.png",
    },
    {
        id: 4,
        name: "Microbiology",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b0170cff-51ef-4593-94fe-c5267804a9d0.png",
    },
    {
        id: 5,
        name: "Hemato - Oncology",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/d03b76c3-1026-4ce3-a721-8e0bb0a4542d.png",
    },
    {
        id: 6,
        name: "Histopathology",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/34a288fe-1cf4-4dd2-9cb1-a927bcbc22f7.png",
    },
]


const RoutineSpecialized = () => {

    return (
        <>
            <div className={style.mainContainer}>
                <div className={style.routine}>
                    <span>Routine & Specialized</span>
                </div>
                <div className={style.routinedatadiv}>
                    {routine?.map((item) => {
                        return (
                            <div className={style.routinedata} key={item?.id}>
                                <div className={style.routinedataimg}>
                                    <img src={item.image} alt="biochemistry-icon" />
                                </div>
                                <div className={style.routinedesc}>
                                    <span>{item.name}</span>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default RoutineSpecialized