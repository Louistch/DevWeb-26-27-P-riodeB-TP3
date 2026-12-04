export default function Salut(props){
    const props={
        name: props.name,
        prenom: props.prenom
    }
    return (
        <p>Bonjour {props.name} {props.prenom} . Bienvenu au reactcamp!</p>
    );
}