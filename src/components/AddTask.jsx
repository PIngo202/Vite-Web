import {useState} from "react";
import Input from "./Input.jsx";
import Buttons from "./Button.jsx";

function AddTasks(props) {
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    return (
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
            <Input type="Text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Insira um titulo" />
            <Input type="text" value={description} placeholder="Digite a descrição da tarefa" onChange={(e) => setDescription(e.target.value)}/>
            <Buttons className="bg-slate-500 text-white px-4 py-2 font-medium" onClick={() => {
                if (description.trim() === "" && title.trim() === "") {
                    setDescription("")
                    setTitle("")
                    return;
                }
                props.onAddTaskSubmit(title, description)
                setDescription("")
                setTitle("")
            }}>Adicionar</Buttons>
        </div>
    )
}

export default AddTasks;