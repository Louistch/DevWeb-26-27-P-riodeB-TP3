export default function Carte({children, ClassName}) {
const classes = ['carte', className].join('');
    return(
        <div className={classes}>
            {children}
        </div>
    )
}