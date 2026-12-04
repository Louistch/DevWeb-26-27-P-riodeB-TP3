import {members} from "../data/members.js";
import Carte from "./Carte.jsx";
import FicheMembre from "./FicheMembre.jsx";
import Avatar from "./Avatar.jsx";

export default function ListeMembres(members) {
    return (
        <div className={"liste-membres"}>
            {members.map((membre) => (
                <Carte key={membre.id}>
                    <div className={"membre-header"}>
                        <Avatar {...membre} />
                    </div>
                </Carte>
            ))}
        </div>
    )
}