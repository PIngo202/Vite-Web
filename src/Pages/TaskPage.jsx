import {useNavigate, useSearchParams} from "react-router-dom";
import {ChevronLeftIcon} from "lucide-react"
import Titule from "../components/Titule.jsx";
import Buttons from "../components/Button.jsx";

function TaskPage() {
    const navigate = useNavigate()
    const [searchParams] = useSearchParams()
    const title = searchParams.get("title")
    const description = searchParams.get("description")
    return (
        <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
            <div className="w-[500px] space-y-4">
                <div className="flex justify-center relative mb-6">
                    <Buttons onClick={() => navigate(-1)}>
                            <ChevronLeftIcon/>
                    </Buttons>
                    <Titule>
                        Task Detalhes
                    </Titule>
                </div>
                <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    )
}

export default TaskPage;