

function Food()
{
    const food1 ="Kiwi";
    const food2 = "Orange"
    return(
        <ul>
            <li>Apple</li>
            <li>Banana</li>
            <li>Orange</li>
            <li>{food1}</li>
            <li>{food2.toUpperCase()}</li>
        </ul>
    );
}

export default Food