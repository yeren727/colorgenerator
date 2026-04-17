

import {useState, useEffect, use} from "react";
import rgbToHex from "../util";
//import rgbToHex from "../util";


function SingleColor(props) {

    const{rgb, index, weight} = props;  
const [alert, setAlert] = useState(false);
//const bgc = rgb.join(",");
const hex = rgbToHex(...rgb);




useEffect(() => {
const timeout = setTimeout(() => {
    setAlert(false);
}, 3000);
return () =>{
    clearTimeout(timeout);

}
}
,[alert])



function copyColor() {
    setAlert(true);
    window.navigator.clipboard.writeText(rgb)
}

    return <article className={`color ${index > 10 && "color-light"}`}
     style={{backgroundColor: `rgb(${rgb})`}}
     onClick={copyColor}
     
     
     
     >
        <p className="percent-value">20%</p>
        <p className="color-value">{rgb}</p>
        {alert && <p className="alert">copied to clipboard</p>}

</article>

}
export default SingleColor;