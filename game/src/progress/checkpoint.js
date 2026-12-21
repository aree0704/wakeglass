export function storage(sandbox){
    const prefix=sandbox?'wakeglass.test.':'wakeglass.2.'
    function read(name){
        try{
            return JSON.parse(localStorage.getItem(prefix+name))
        }catch{
            return null
        }
    }
    function write(name,value){
        try{
            if(value===null) localStorage.removeItem(prefix+name)
            else localStorage.setItem(prefix+name,JSON.stringify(value))
            return true
        }catch{
            return false
        }
    }
    return {read,write}
}
