import React, {useState, useEffect} from "react";
import "./MyComponent.css";


//Define Const

//Return Functions

function MyComponent(){

    const [count, SetCount] = useState(0);
    const color = count % 2 !==0 ? "red" : "green";

    useEffect( () => {
        document.title = `Count:  ${count}`;
    }, [count]
        
    );

    function addCount(){
        SetCount(c => c+1);
    }

    function minusCount(){
        SetCount(c => c-1);
    }


    return(
        <div className="counter">
            <p className="counter-text" style={{color : color}}>Count: {count}</p>
            <button className="btn btn-add" onClick={addCount}>Add</button>
            <button className="btn btn-minus" onClick={minusCount}>Minus</button>
        </div>
    );
}

export default MyComponent