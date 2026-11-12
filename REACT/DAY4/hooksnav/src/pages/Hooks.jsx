import { useNavigate } from "react-router-dom";

const Hooks = () => {

const navigate = useNavigate()

const Forward = () => {
    navigate(1)
}

const Backward = () => {
    navigate(-1)
}


    return (
        <>
            <div>
        <button className="bg-red-300 p-5 text-white gap-10 flex justify-center items-center"  onClick={Forward}>Forward</button>
        <button onClick={Backward}>Backward</button>
       
            </div>
        </>
    )
}

export default Hooks
