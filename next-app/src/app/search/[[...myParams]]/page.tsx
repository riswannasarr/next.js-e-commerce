import React from "react";

export default function DynamicSearch(props: any) {

    const myParams: String[] = props.params.myParams;
    console.log("My Params:", myParams);

    const category = myParams[0];
    const group = myParams[1];
    const brand = myParams[2];
    const modelNo = myParams[3];
    const aaa = myParams[4];

    return (
        <div>
            DynamicSearch: {category}-{group}-{brand}-{modelNo}-{aaa}
        </div>
    );
}