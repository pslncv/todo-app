import { useState, type ChangeEvent, type FormEvent} from "react";

const Todoinput = () => {
    
    const [inputValue, setInputValue] = useState<string>("")
    
    const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => setInputValue(e.target.value)
    
    const handleFormSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        console.clear();        
        console.log(inputValue);    
        setInputValue("")
    }
    
    return (
        <form onSubmit={handleFormSubmit}>
            <input value={inputValue} onChange={handleInputChange}/>
            <button type="submit">Write</button>
        </form>
    );
}
 
export default Todoinput;