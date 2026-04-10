//props Drilling :- parent component se child and grand child me data send karne ko Props 
// Drilling kahte hai. Yaha Child and Grandchild as component hai

function Child({name}){
    return (
        <>
            <h2>Child function call {name}</h2>
            <Grandchild value={name}/>
        </>
    )
}

function Grandchild({value}){
    return (
        <h3>Grandchild function Load : {value}</h3>
    )
}


function PropsDrilling(){  //this is parent component

    return(
        <Child name="suman singh" />
    )
}
export default PropsDrilling;