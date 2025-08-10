import React from 'react'
import style from "./Moleculer.module.css"


const moleculer = [
    {
        id: 1,
        name: "Clinical Genomics",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/fabacdde-73ba-43af-86b9-a2f143f22db6.png",
    },
    {
        id: 2,
        name: "Clinical Cytogenetics",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/5f2af80a-8959-40cc-b342-0c8abfe13207.png",
    },
    {
        id: 3,
        name: "Molecular Diagnostics",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/155d7341-1e4d-4d44-8a50-1b39247949fe.png",
    },
    {
        id: 4,
        name: "Molecular Oncology",
        image: "https://staticcdn.redcliffelabs.com/media/gallary-file/None/b9a441b0-cd14-4f08-bdbf-99db9dd2cb17.png",
    },

]


const MoleculerGenomics = () => {
    return (
        <>
            <div className={style.mainContainer}>
                <div className={style.moleculer}>
                    <span>Molecular & Genomics</span>
                </div>
                <div className={style.moleculerdatadiv}>
                    {moleculer?.map((item) => {
                        return (
                            <div className={style.moleculerdata} key={item?.id}>
                                <div className={style.moleculerdataimg}>
                                    <img src={item.image} alt="Clinical-Genomics-icon" />
                                </div>
                                <div className={style.moleculerdesc}>
                                    <span>{item.name}</span>
                                </div>
                            </div>

                        )
                    }
                    )}
                </div>
            </div>
        </>
    )
}

export default MoleculerGenomics