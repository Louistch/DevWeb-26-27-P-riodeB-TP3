export default function Carte({children, ClassName}) {
const classes = ['carte', ClassName].join('');
    return(
        <div className={classes}>
            {children}
        </div>
    )
}