'use client'
import ArrowDownIcon from "./ArrowDownIcon";

const ExplorerBtn = () => {
    return (
        <button id={"explore-btn"} type={"button"} onClick={() => {console.log("clicked")}}
            className={"mt-6 mx-auto"}
        >
            <a href={"#events"}>
                Explore Events
                <ArrowDownIcon />
            </a>
        </button>
    )
}
export default ExplorerBtn
