import Webcam from "react-webcam";

export default function WebcamPreview(){

return(

<Webcam

audio={false}

className="rounded-3xl"

screenshotFormat="image/jpeg"

/>

);

}