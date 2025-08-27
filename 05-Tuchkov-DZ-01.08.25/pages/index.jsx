import { createContext, useContext, useState } from "react";


const ToDoContext = createContext();

class ListItem
{
    text = '';
    id = Math.random();

    constructor(text)
    {
        Object.assign(this, { text });
    }
}


export default function Page()
{
    const [list, setList] = useState([]);
    const add = text => setList(prev => [...prev, new ListItem(text)]);
    const deleteItem = id => setList(prev=>prev.filter(el => id !== el.id));
    

    return <>
        <ToDoContext value={{list, add, deleteItem}}>
            <Form />
            <List />
        </ToDoContext>
    </>
}


function Form()
{
    const [value, setValue] = useState('');
    const {add} = useContext(ToDoContext);
    return <>
        <input value={value} onInput={event=>setValue(event.target.value)}/>
        <button onClick={() => add(value)}>Добавить задачу</button>
    </>
}


/**
 * 
 * @param {object} props
 * @param {ListItem} props.item 
 * @returns {JSX.Element}
 */
function ToDoItem({item})
{
    const {deleteItem} = useContext(ToDoContext);
    return <li>
        {item.text}
        <button onClick={() => deleteItem(item.id)}>Удалить</button>
    </li>
}


function List()
{
    const {list} = useContext(ToDoContext);
    return <>
        <fieldset>
            <ol>
                {list.map(item=><ToDoItem item={item} />)}
            </ol>
        </fieldset>
    </>
}