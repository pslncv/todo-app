import { useState } from "react";

const TodoList = () => {

    type Todo = {
        id: number;
        title: string;
        done: boolean;
    }

    const [todos, setTodos] = useState<Todo[]>([
        {id: 1, title: "Breakfast", done: false},
        {id: 2, title: "Coding", done: false}
    ])
    
    // Приняли в функцию
    // handleTodoComplete
    // два параметра:
    //                         теущую todo
    //                                              и объект события, чтобы можно было
    //                                              по ключам объекта события с ним как-то взаимодействовать
    const handleTodoComplete = (todoToToggle: Todo) => {
        // Старый массив не трогаем,
        // создаём новый
        //               Новый делаем из старого,
        //               пробегаясь по каждой тудушке масиива отдельно
        const newTodos = todos.map(todo => {
            // Чтобы сравнить
            // id тудушки
            // из состояния
            //              С той тудушкой, id
            //              которой принадлежит
            //              сейчас в функии этой
            if (todo.id === todoToToggle.id) {
                // Перезаписали тудушку, поменяли у неё id
                return {...todo, done: !todo.done}
            }
            // Если это не она, просто возвращаем саму todo без изменений,
            return todo
        })       
        setTodos(newTodos)        
    }

    return (
        <ul>
            {todos.map(todo =>
                <li key={todo.id}>
                    <input
                        type="checkbox"
                        checked={todo.done}
                        onChange={() => handleTodoComplete(todo)}/>
                    {todo.title}
                </li>
            )}
        </ul>
    );
}
 
export default TodoList;