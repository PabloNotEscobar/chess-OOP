import React, {FC} from 'react';
import {Figure} from "../models/figures/Figure";

interface LostFigures {
    title: string;
    figures: Figure[]
}

const LostFigures: FC<LostFigures> = ({title, figures}) => {
    return (
        <div className="lost">
            <h3>{title}</h3>
            {figures.map(f =>
                <div key={f.id}>
                    {f.name} {f.logo && <img src={f.logo} width={20} height={20}  alt={""}/>}
                </div>
            )}
            
        </div>
    );
};

export default LostFigures;